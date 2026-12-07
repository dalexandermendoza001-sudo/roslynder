# 02.3 — Gestionar cuenta

## Objetivo

Permitir que el usuario autenticado gestione el acceso a su cuenta mediante la administración de sus sesiones y la consulta de actividad de acceso, sin modificar directamente el estado de la cuenta, los roles, los permisos ni la información personal o comercial.

## Alcance

Esta funcionalidad comprende:

* Consultar información de la sesión actual.
* Cerrar la sesión actual.
* Consultar información de sesiones recientes, con fines de seguridad.
* Aplicar las reglas funcionales de sustitución e invalidación de sesiones.
* Invalidar las sesiones existentes después de un cambio exitoso de contraseña.

La consulta de datos personales y del resumen general de la cuenta corresponde a **02.1 — Consultar información personal**. La modificación de datos personales corresponde a **02.2 — Modificar información personal**. La desactivación y eliminación de cuenta corresponden a **02.5 — Desactivar / eliminar cuenta**.

## Reglas funcionales

### RF-CTA-01 — Acceso a la gestión de sesiones

El usuario autenticado podrá acceder a la sección de gestión de sesiones de su propia cuenta.

### RF-CTA-02 — Consulta de sesión actual

El usuario podrá consultar información general de la sesión que está utilizando, sin acceder a datos técnicos sensibles.

### RF-CTA-03 — Una sesión activa por cuenta

Para el MVP, una cuenta podrá mantener únicamente una sesión activa a la vez.

### RF-CTA-04 — Nuevo inicio de sesión

Cuando una cuenta que ya posee una sesión activa complete correctamente un nuevo inicio de sesión desde otro dispositivo o navegador, el sistema deberá invalidar la sesión anterior y establecer la nueva como la única sesión activa.

La sustitución ocurrirá únicamente después de que las credenciales hayan sido autenticadas correctamente.

```text
DISPOSITIVO A
     ↓
SESIÓN A ACTIVA
     ↓
INICIO DE SESIÓN CORRECTO DESDE B
     ↓
INVALIDAR SESIÓN A
     ↓
ESTABLECER SESIÓN B
     ↓
SESIÓN B ACTIVA
```

### RF-CTA-05 — Efecto de la invalidación

Una sesión cerrada, expirada o invalidada no podrá continuar realizando acciones autenticadas ni acceder a funcionalidades privadas.

### RF-CTA-06 — Notificación de nuevo inicio de sesión

Cuando una nueva sesión sustituya a una anterior, ROSLYNDER podrá notificar al usuario sobre el nuevo inicio de sesión mediante los mecanismos disponibles.

La validez de la sesión no dependerá de que el usuario reciba o consulte dicha notificación.

### RF-CTA-07 — Cambio de contraseña

Después de un cambio exitoso de contraseña, el sistema deberá invalidar las sesiones existentes de la cuenta. El usuario deberá autenticarse nuevamente.

El procedimiento para cambiar la contraseña se define en la funcionalidad de seguridad correspondiente; esta regla establece únicamente el efecto sobre las sesiones.

### RF-CTA-08 — Consulta de sesiones recientes

El usuario podrá consultar información de sesiones recientes de su propia cuenta, cuando esté disponible, con fines de seguimiento y seguridad.

La consulta del historial no implica que varias sesiones puedan permanecer activas simultáneamente.

### RF-CTA-09 — Separación entre sesión y cuenta

Cerrar, expirar o invalidar una sesión no modifica el estado de la cuenta.

### RF-CTA-10 — Separación entre sesión y roles

Cerrar, expirar o invalidar una sesión no modifica los roles ni los permisos asociados a la cuenta.

### RF-CTA-11 — Conservación de información

Cerrar, expirar o invalidar una sesión no elimina ni modifica los datos personales, comerciales, publicaciones, productos, pedidos u otra información asociada a la cuenta.

### RF-CTA-12 — Restricción de consulta

El usuario solo podrá consultar información de sesiones asociadas a su propia cuenta.

### RF-CTA-13 — Detalles técnicos

Los mecanismos de identificación de sesiones, dispositivos, tokens, direcciones IP, almacenamiento, expiración y revocación se definirán durante el diseño técnico y de seguridad. La información técnica sensible no deberá exponerse en la interfaz.

## Flujo de sustitución de sesión

```text
Cuenta con sesión activa
        ↓
Usuario inicia sesión desde otro dispositivo
        ↓
Sistema valida las credenciales
        ↓
¿Autenticación correcta?
   ┌────┴────┐
  NO         SÍ
  ↓           ↓
No alterar   Identificar sesión activa
la sesión         ↓
anterior      Invalidar sesión anterior
                  ↓
             Crear nueva sesión
                  ↓
             Nueva sesión activa
                  ↓
             Notificación opcional
```

## Casos especiales

* Credenciales incorrectas desde otro dispositivo → no sustituir la sesión activa existente.
* Sesión anterior invalidada → no puede utilizarse para acceder a funciones privadas.
* Cambio exitoso de contraseña → invalidar las sesiones existentes.
* Cuenta bloqueada o suspendida → impedir nuevos accesos según las reglas de autenticación.
* Error al consultar el historial → informar al usuario sin revelar información técnica sensible.

## Consideraciones y límites

* El estado de la cuenta se consulta en **02.1 — Consultar información personal**; no se modifica aquí.
* Los roles se asignan y gestionan mediante las reglas de **03 — Roles y permisos**.
* El cierre voluntario de la sesión actual se detalla en **Autenticación / Cierre de sesión**.
* La desactivación y eliminación de cuenta se detallan en **02.5 — Desactivar / eliminar cuenta**.
* La duración máxima de una sesión, el tiempo de inactividad y los criterios de expiración automática continúan pendientes de definición. No se establece aquí un tiempo de 30 minutos ni otro valor.
* El comportamiento al cerrar el navegador y los mecanismos técnicos de recuperación de sesión quedan para el diseño técnico y de seguridad.

## Resultado esperado

La gestión de sesiones permite al usuario revisar la actividad de acceso de su cuenta y mantener el control sobre su sesión, aplicando la regla del MVP de una sola sesión activa por cuenta, sin confundir la sesión con el estado, los roles o los datos de la cuenta.
