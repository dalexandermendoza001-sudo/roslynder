# 04 — Perfil comercial

## Estado del documento

- **Fase:** análisis funcional.
- **Estado:** especificación inicial en desarrollo.
- **Fecha de consolidación:** 2026-12-10.
- **Fuente:** decisiones confirmadas por el usuario durante el análisis funcional del módulo 04, 2026-12-09 y 2026-12-10.
- **Alcance:** este documento recoge decisiones conceptuales y reglas funcionales aprobadas. No constituye un modelo de datos, diseño técnico ni autorización para implementar reglas todavía pendientes.

## 1. Objetivo y conceptos

El módulo 04 define cómo una cuenta crea, identifica, configura, administra, habilita, pausa y cierra perfiles comerciales dentro de ROSLYNDER.

Se deben mantener separados estos conceptos:

- **Cuenta de usuario:** identidad de una persona en ROSLYNDER.
- **Perfil comercial:** identidad de un negocio u operación comercial administrada dentro de ROSLYNDER.
- **Actividad económica:** actividad que desarrolla el perfil (por ejemplo, tienda, restaurante o venta de vestimenta).
- **Establecimiento:** ubicación física asociada a una o más actividades, cuando corresponda.
- **Escaparate digital:** representación pública de una actividad comercial en el marketplace.

Una cuenta puede crear y administrar varios perfiles comerciales independientes. Un perfil comercial puede comprender varias actividades económicas; no debe confundirse el perfil con una sola categoría o actividad.

## 2. Titularidad y administración

### Decisiones aprobadas

1. Una misma cuenta puede crear y administrar varios perfiles comerciales independientes.
2. Cada perfil comercial tiene un único titular responsable.
3. La cuenta que crea el perfil queda automáticamente como titular inicial.
4. Un perfil puede ser administrado por varias cuentas.
5. Los encargados o colaboradores reciben permisos específicos, limitados a las funciones y ámbitos asignados.
6. Ser encargado o administrador operativo no convierte a una cuenta en titular.
7. La titularidad puede transferirse mediante un proceso explícito: el titular actual inicia la transferencia, la nueva persona titular debe aceptarla y el sistema registra el cambio. Sin aceptación, la transferencia no se completa y se conserva la titularidad vigente.

El procedimiento ampliado de transferencia, permisos de colaboradores, recuperación de titularidad y controversias se desarrolla en [Titularidad, colaboradores y controversias de perfiles comerciales](./titularidad-colaboradores-y-disputas.md). Los aspectos expresamente pendientes en ese documento no se consideran definidos.

## 3. Creación del perfil comercial

### Datos de entrada

El único dato que el usuario debe introducir obligatoriamente para crear inicialmente un perfil es el **nombre comercial**.

### Datos asignados por el sistema

Al crear el perfil, el sistema asigna:

- Identificador interno único e inmutable.
- Cuenta titular inicial (la cuenta creadora).
- Fecha de creación.
- Estado inicial **BORRADOR**.

### Reglas aprobadas

- Los nombres comerciales no necesitan ser únicos: dos perfiles diferentes pueden tener el mismo nombre.
- El identificador interno distingue de forma inequívoca cada perfil.
- Crear un perfil no significa publicarlo ni habilitarlo para operar.
- La creación y la habilitación para operar son procesos independientes.

En estado BORRADOR, el perfil existe y tiene titular, pero no es visible públicamente ni puede ejecutar operaciones comerciales que requieran un perfil habilitado.

Los datos de configuración posteriores —actividades, modalidad, establecimientos, colaboradores y otros— se definirán en sus apartados correspondientes. No se exigirán como condición para la creación inicial.

## 4. Identidad comercial, nombre y URL

### 4.1 Elementos diferenciados

- **Identificador interno:** permanente, único y no modificable.
- **Nombre comercial:** denominación visible del negocio; puede repetirse entre perfiles.
- **URL pública:** dirección única para localizar el perfil en ROSLYNDER. Ejemplo ilustrativo: `roslynder.com/calzado-excelencia`.

La URL no sustituye la verificación de identidad ni constituye por sí sola una medida de seguridad.

### 4.2 Cambio de marca

Se considera cambio de marca cuando el mismo negocio modifica su nombre comercial y conserva la continuidad del mismo perfil.

Reglas aprobadas:

- Solo el titular puede solicitar el cambio de nombre comercial.
- Los encargados no pueden modificar la identidad comercial.
- El cambio ordinario requiere que hayan transcurrido al menos **90 días desde el último cambio aprobado**. El cómputo comienza cuando se aplica el cambio.
- Los cambios ordinarios se aplican automáticamente después de superar los controles del sistema.
- Los cambios sensibles pasan a revisión administrativa antes de aplicarse.
- ROSLYNDER conserva el historial de nombres anteriores, fechas y responsables.
- Los cambios aprobados generan una notificación a los clientes.
- El identificador interno y la titularidad no cambian por un cambio de marca.

Se consideran señales que pueden motivar revisión administrativa, entre otras, indicios de suplantación, denuncias, conflictos de titularidad o circunstancias que puedan afectar la confianza de los clientes. Los criterios concretos de detección y revisión quedan pendientes.

### 4.3 URL y continuidad

Reglas aprobadas:

- Cada URL pública debe ser única y estar vinculada a un solo perfil.
- Las URL anteriores permanecen reservadas para el perfil original y redirigen a su URL actual.
- Una URL anterior no puede asignarse a otro perfil, aunque el negocio cambie de nombre o cierre.
- El nombre comercial puede repetirse; la URL no.

La generación del segmento URL, normalización de caracteres, colisiones, palabras reservadas, moderación y momento exacto de actualización de la URL requieren especificación adicional.

### 4.4 Cambio de identidad empresarial

Se distingue del cambio de marca.

- **Cambio de marca:** el mismo negocio conserva la continuidad del perfil y su historial.
- **Cambio de identidad empresarial:** se pretende representar a un negocio diferente; requiere un procedimiento independiente y no hereda automáticamente la reputación del perfil anterior.

Los criterios para determinar cuándo existe un cambio de identidad, las pruebas documentales y el tratamiento de reorganizaciones, ventas o sucesiones empresariales quedan pendientes. La verificación documental o legal es una medida a estudiar, no una regla ya definida.

## 5. Estados del perfil comercial

### Estados conceptuales acordados

| Estado | Comportamiento general |
|---|---|
| **BORRADOR** | El perfil ya existe, pero no es público ni puede operar comercialmente. |
| **ACTIVO** | Puede operar públicamente, sujeto al estado de cada actividad. |
| **PAUSADO** | Interrupción temporal voluntaria; no recibe nuevas operaciones públicas. |
| **SUSPENDIDO** | Bloqueo administrativo; todas las actividades quedan bloqueadas. |
| **CERRADO** | Finalización de operaciones; ninguna actividad opera públicamente y se conserva el historial. |

La matriz completa de transiciones, condiciones, notificaciones, plazos y permisos para cada estado sigue pendiente.

### 5.1 Jerarquía del estado general y las actividades

El perfil puede contener varias actividades económicas, cada una con su propio estado operativo.

Reglas aprobadas:

- Con el perfil ACTIVO, cada actividad puede operar según su propio estado.
- Si el perfil está PAUSADO, ninguna actividad recibe nuevas operaciones públicas, aunque figure individualmente como activa.
- Si el perfil está SUSPENDIDO, todas sus actividades quedan bloqueadas.
- Si el perfil está CERRADO, ninguna actividad puede continuar operando públicamente.
- Pausar o cerrar una actividad no afecta automáticamente a las demás actividades del mismo perfil.

El estado general del perfil funciona como condición superior de habilitación. El catálogo definitivo de estados y transiciones de una actividad debe definirse en la especificación de actividades.

## 6. Responsabilidades sobre los estados

Reglas aprobadas:

| Acción | Responsable |
|---|---|
| Pausar temporalmente el perfil | Titular |
| Reactivar un perfil pausado | Titular |
| Solicitar el cierre definitivo | Titular |
| Suspender por incumplimiento | Administración de ROSLYNDER |
| Reactivar un perfil suspendido | Administración, después de revisar el caso |

Los encargados no pueden cambiar el estado general del perfil.

El cierre definitivo se solicita por el titular. La solicitud inicia un proceso y no equivale a completar inmediatamente el cierre.

## 7. Pedidos y reservas al pausar o cerrar

### 7.1 Perfil PAUSADO

Al pausar un perfil:

1. Se suspende la recepción de nuevos pedidos y reservas.
2. Los pedidos ya aceptados y las reservas existentes se conservan.
3. El titular puede consultar y gestionar los compromisos pendientes.
4. La pausa no cancela automáticamente pedidos ni reservas.
5. Los pedidos y reservas mantienen sus propios ciclos de vida.
6. La reactivación permite volver a recibir operaciones si la actividad correspondiente está habilitada.

### 7.2 Cierre definitivo

Un perfil no puede completar su cierre definitivo mientras existan pedidos o reservas pendientes de resolución.

Proceso acordado:

1. El titular solicita el cierre.
2. ROSLYNDER verifica si existen pedidos o reservas pendientes.
3. Si existen compromisos pendientes, la solicitud permanece en proceso y el perfil deja de recibir nuevas operaciones.
4. El titular debe resolver los compromisos existentes.
5. Cuando no existan pendientes, se completa el cierre.

Los registros históricos de pedidos y reservas deben conservarse después del cierre.

La definición exacta de qué estados de pedido o reserva cuentan como pendientes debe alinearse con los módulos funcionales correspondientes.

## 8. Cierre y conservación histórica

El cierre comercial no equivale a eliminar el perfil del sistema.

Al cerrar un perfil se conservan, como mínimo conceptual:

- Identificador interno.
- Historial de nombres y URL.
- Historial de titularidad.
- Registros necesarios para auditoría.
- Historial de operaciones que deba conservarse.

El escaparate deja de funcionar como canal comercial público. Las URL anteriores siguen vinculadas al perfil y no se liberan para reutilización.

La eliminación definitiva es un proceso excepcional, distinto del cierre comercial, sujeto a políticas de conservación, obligaciones legales y protección de registros. Sus condiciones no están definidas todavía.

## 9. Decisiones aprobadas y asuntos pendientes

### Decisiones aprobadas

- Una cuenta puede administrar varios perfiles comerciales.
- Cada perfil tiene un único titular y varios colaboradores posibles.
- La cuenta creadora es el titular inicial.
- La transferencia de titularidad requiere aceptación de la nueva persona titular.
- El nombre comercial es el único dato que introduce el usuario en la creación inicial.
- El sistema asigna identificador, titular, fecha y estado BORRADOR.
- Los nombres comerciales pueden repetirse.
- El identificador interno es único e inmutable.
- La creación y habilitación son procesos independientes.
- Solo el titular solicita cambios de nombre.
- El cambio ordinario tiene un intervalo mínimo de 90 días desde el último cambio aprobado.
- Los cambios ordinarios pasan controles automáticos; los sensibles requieren revisión administrativa.
- Se conserva el historial de nombres y se notifica a los clientes por cambios aprobados.
- Las URL son únicas; las anteriores se conservan y redirigen al perfil original.
- Cambio de marca y cambio de identidad empresarial son procesos diferentes.
- Se distinguen BORRADOR, ACTIVO, PAUSADO, SUSPENDIDO y CERRADO como estados conceptuales.
- Cada actividad mantiene su estado operativo, subordinado al estado general del perfil.
- El titular controla pausa, reactivación y solicitud de cierre; la administración controla suspensión y reactivación posterior a revisión.
- Pausar no cancela compromisos existentes ni permite nuevas operaciones.
- El cierre definitivo espera a que se resuelvan pedidos y reservas pendientes.
- El cierre conserva identidad, URL e historial; no equivale a eliminación.

### Pendientes de especificación

- Datos y pasos de configuración posteriores a la creación.
- Catálogo y reglas de actividades económicas.
- Estados y transiciones detalladas de actividades.
- Matriz completa de transición de estados del perfil.
- Criterios objetivos para clasificar un cambio de nombre como sensible.
- Si los cambios sensibles pueden exceptuarse del intervalo de 90 días.
- Reglas de generación y normalización de URL, palabras reservadas y colisiones.
- Criterios y evidencias para diferenciar cambio de marca de cambio de identidad empresarial.
- Procedimiento completo de transferencia de titularidad.
- Notificaciones, plazos, apelaciones y tratamiento de casos excepcionales.
- Estados exactos de pedidos y reservas que bloquean el cierre.
- Política de conservación y condiciones de eliminación definitiva.
- Requisitos de verificación comercial y documental, sin asumirlos como obligatorios hasta analizarlos.

## 10. Relación con otros módulos

- **02 — Usuarios:** la cuenta de usuario es independiente del perfil comercial. Una cuenta puede tener varios perfiles.
- **03 — Roles y permisos:** los permisos de colaboradores deben limitarse por función y ámbito. El rol general no concede acceso indiscriminado a todos los perfiles.
- **Productos y publicaciones:** deberán definirse las relaciones entre catálogo, actividad y escaparates sin confundir el perfil con una publicación.
- **Pedidos y reservas:** sus ciclos de vida determinan qué compromisos deben resolverse antes de completar el cierre.

## 11. Trazabilidad

Consolidación de decisiones confirmadas durante las conversaciones de análisis funcional del 2026-12-09 y 2026-12-10. Las decisiones de titularidad inicial y reglas de múltiples perfiles se complementan con el registro previo del 2026-12-09.

Este documento debe evolucionar mediante revisiones funcionales explícitas. Las secciones de pendientes no deben interpretarse como requisitos aprobados.
