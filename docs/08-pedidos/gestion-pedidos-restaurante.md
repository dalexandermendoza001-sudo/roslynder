# 08 — Gestión de pedidos de restaurante

## 1. Objetivo

Definir el comportamiento funcional de los pedidos que administra un perfil comercial de tipo restaurante en ROSLYNDER.

Este documento recoge las decisiones aprobadas durante el análisis funcional. No define todavía tablas, campos físicos, API ni implementación.

## 2. Alcance del MVP

- El restaurante puede mostrar públicamente sus menús y extras.
- El pedido operativo se registra en ROSLYNDER cuando el restaurante lo ingresa, por ejemplo, desde caja.
- La reserva se representa como un pedido que permanece en estado `EN ESPERA`.
- El pedido avanza por etapas mediante acciones de confirmación.
- El retiro, la cancelación y la falta de retiro cierran el ciclo operativo.
- ROSLYNDER no procesa pagos ni emite comprobantes tributarios en este flujo del MVP.

La posibilidad de recibir y registrar pedidos remotos directamente desde una cesta de ROSLYNDER queda fuera del alcance aprobado para el MVP. El cliente puede consultar el menú antes de acudir o comunicarse con el restaurante; el pedido solo existe en ROSLYNDER cuando el restaurante lo registra.

## 3. Origen y registro de la reserva

### 3.1 Reserva = pedido en espera

Una reserva no constituye un estado adicional. Cuando el restaurante registra una reserva, se crea un pedido cuyo estado inicial es `EN ESPERA`.

```text
Cliente consulta el menú
        ↓
Cliente solicita una reserva
        ↓
El restaurante acepta y registra el pedido
        ↓
      EN ESPERA
```

Si el cliente llama o acuerda una reserva por otro medio, pero el restaurante no la registra en ROSLYNDER, el sistema no tendrá constancia de ella.

### 3.2 Hora de retiro y tiempo de espera

- El pedido puede registrar una hora prevista de retiro.
- El restaurante define el tiempo de espera aplicable a sus pedidos reservados.
- El tiempo configurado se toma en cuenta desde que la reserva queda registrada en ROSLYNDER.
- No se establece un plazo universal de 30 minutos: cada restaurante determina el parámetro que utilizará.

**Pendiente de definición:** qué acción ejecutará el sistema al cumplirse el tiempo configurado. Debemos decidir si solo notificará al personal, si permitirá marcar el pedido como `NO RETIRADO` o si existirá alguna automatización. No se considera aprobada una cancelación automática.

## 4. Datos de referencia del cliente

Para el MVP se acuerda solicitar únicamente:

| Dato | Uso |
|---|---|
| Nombre | Referencia para reconocer al cliente junto con el código del pedido. |
| Teléfono | Dato de contacto cuando el restaurante lo necesite para comunicarse sobre la reserva o el pedido. |

El teléfono no identifica por sí mismo una cuenta de ROSLYNDER. El cliente no necesita registrarse ni iniciar sesión para que el restaurante registre un pedido presencial o una reserva.

No se requieren, para este flujo, correo electrónico, dirección ni datos personales completos.

## 5. Contenido del pedido

### 5.1 Uno o varios menús

Un pedido puede contener uno o varios menús. Cada menú incluido tiene su propia cantidad.

Ejemplo:

| Detalle | Cantidad |
|---|---:|
| Almuerzo ejecutivo | 2 |
| Menú económico | 1 |

Por tanto, el pedido no se limita a un único menú con una sola cantidad general.

### 5.2 Extras

Los extras son ofrecimientos adicionales administrados por el restaurante, por ejemplo, una porción de papas, arroz o una bebida.

Se acuerda permitir dos formas de incorporarlos:

1. **Extra asociado a un menú del pedido:** permite identificar a cuál de los menús corresponde el adicional.
2. **Extra independiente del pedido:** se agrega al pedido general sin asociarlo a un menú específico.

Ejemplo:

- 2 × Almuerzo ejecutivo.
- 1 porción extra de papas asociada a uno de los almuerzos.
- 1 bebida adicional independiente.

La relación exacta entre cada extra y las unidades individuales de un menú, así como las reglas de cantidades y precios, se detallará en el análisis de datos y en la especificación funcional complementaria.

### 5.3 Modificaciones

- Mientras el pedido está en espera, puede revisarse y modificarse antes de confirmar su paso a preparación.
- Después de confirmar el pedido, las modificaciones dejan de ser libres y pasan a ser excepcionales y controladas.
- Una modificación posterior a la confirmación requiere una nueva conformidad del cliente, debe ser viable según el avance de la preparación y debe conservar trazabilidad.
- El pedido no vuelve a un estado anterior para aplicar una modificación.

## 6. Estados y transiciones

El ciclo operativo aprobado es:

```text
EN ESPERA
    │
    │ Confirmar pedido
    ▼
EN PREPARACIÓN
    │
    │ Confirmar preparación
    ▼
LISTO PARA RETIRAR
    │
    │ Registrar el resultado del cierre
    ▼
TÉRMINO DE PROCESO
```

| Estado actual | Acción | Estado siguiente |
|---|---|---|
| EN ESPERA | Confirmar pedido | EN PREPARACIÓN |
| EN PREPARACIÓN | Confirmar preparación | LISTO PARA RETIRAR |
| LISTO PARA RETIRAR | Retirado | TÉRMINO DE PROCESO |
| LISTO PARA RETIRAR | Cancelado | TÉRMINO DE PROCESO |
| LISTO PARA RETIRAR | No retirado | TÉRMINO DE PROCESO |

### 6.1 Significado de los estados

- **EN ESPERA:** el restaurante registró la reserva o pedido, pero todavía no confirmó su paso a preparación.
- **EN PREPARACIÓN:** el pedido fue confirmado y se encuentra en proceso de preparación.
- **LISTO PARA RETIRAR:** la preparación terminó y el pedido está disponible para que el cliente lo retire.
- **TÉRMINO DE PROCESO:** el ciclo operativo concluyó. No es, por sí solo, una afirmación de que hubo una venta.

### 6.2 Resultado del término de proceso

Al cerrar el ciclo se registra una de estas acciones:

| Acción de cierre | Significado | Resultado comercial |
|---|---|---|
| **RETIRADO** | El cliente recibió el pedido. | Venta efectiva. |
| **CANCELADO** | El pedido fue cancelado. | No venta. |
| **NO RETIRADO** | El pedido estuvo listo, pero el cliente no lo retiró dentro del plazo aplicable. | No venta. |

No se crean tres estados finales independientes. Se utiliza un único estado terminal, `TÉRMINO DE PROCESO`, acompañado del resultado que explica cómo concluyó el pedido.

**Pendiente de precisión:** se debe definir en qué etapas y bajo qué condiciones puede ejecutarse la cancelación. La tabla anterior representa el resultado de cierre, no autoriza por sí sola la cancelación en cualquier etapa.

## 7. Actores y responsabilidades

- El pedido se registra desde la operación del restaurante, normalmente en caja.
- La cocina participa en la preparación real, pero no es un actor que deba iniciar sesión en ROSLYNDER durante el MVP.
- ROSLYNDER no exige que exista una pantalla o dispositivo en cocina.
- La confirmación de que el pedido está listo puede realizarla personal autorizado del restaurante.
- La verificación del código y la confirmación del retiro también pueden ser realizadas por personal autorizado.

No se fija la responsabilidad exclusivamente en una persona denominada cajero, dueño, mesero o cocinero. La organización del personal puede variar entre restaurantes.

## 8. Código del pedido

- El código se genera cuando el restaurante confirma definitivamente el pedido.
- El código identifica al pedido, no al cliente.
- El nombre del cliente es una referencia complementaria; no basta por sí solo para identificar una entrega.
- El personal verifica el código antes de entregar el pedido y registra la acción `RETIRADO`.

## 9. Pago

- ROSLYNDER no procesa ni verifica directamente la transacción de pago en este flujo del MVP.
- El pago se realiza directamente con el restaurante.
- La confirmación del pedido se realiza en el contexto operativo en que el restaurante gestiona el cobro.
- El resultado comercial del pedido se determina al cerrar su ciclo: `RETIRADO` representa una venta efectiva; `CANCELADO` y `NO RETIRADO` representan no venta.

El estado operativo del pedido y la información de pago son conceptos distintos. El detalle de los métodos de pago admitidos y el tratamiento de un pedido cancelado después de haber sido pagado requieren definición adicional.

## 10. Decisiones pendientes

No deben implementarse por suposición los siguientes puntos:

1. Acción exacta al cumplirse el tiempo de espera configurado por el restaurante.
2. Etapas y condiciones en las que se permite cancelar un pedido.
3. Tratamiento de un pedido que se cancela después de que el restaurante registró el pago.
4. Métodos de pago que el restaurante podrá indicar o configurar.
5. Reglas detalladas de cantidades y asociación de extras con las unidades de cada menú.
6. Si las observaciones se registran por pedido, por menú o por extra.
7. Plazo y condiciones concretas para clasificar un pedido como `NO RETIRADO`.

## 11. Trazabilidad de decisiones

- **Fecha de consolidación:** 2026-12-07.
- **Fuente:** decisiones funcionales aprobadas durante las conversaciones de análisis de ROSLYNDER sobre el módulo de restaurante y la gestión de pedidos.
- **Estado:** especificación funcional en elaboración; las decisiones pendientes se mantienen explícitamente abiertas.
