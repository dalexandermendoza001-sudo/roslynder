# 02.4 — Gestionar preferencias

## Objetivo

Permitir que el usuario autenticado configure determinadas preferencias relacionadas con la forma en que ROSLYNDER le informa sobre actividades, comunicaciones y funcionalidades relacionadas con su experiencia dentro del sistema.

Las preferencias son independientes de los datos personales, roles, permisos y estado de cuenta.

## Funciones incluidas

La gestión de preferencias comprende:

* Preferencias de notificaciones.
* Preferencias de comunicación.
* Preferencia de ubicación.

---

# 02.4.1 — Preferencias de notificaciones

## Objetivo

Permitir que el usuario configure las notificaciones de actividad y sus canales disponibles. Las notificaciones críticas de seguridad y cuenta se mantienen habilitadas en los canales que ROSLYNDER determine para cada evento.

## Tipos de notificaciones

Las notificaciones se clasifican inicialmente en:

### Notificaciones críticas de seguridad y cuenta

Corresponden a eventos importantes relacionados con la seguridad o el funcionamiento de la cuenta.

Ejemplos:

* Cambio de contraseña.
* Cambio de correo electrónico.
* Nuevo inicio de sesión.
* Bloqueo de cuenta.
* Suspensión de cuenta.
* Solicitud de eliminación de cuenta.
* Reactivación de cuenta.
* Otros eventos críticos de seguridad o cuenta.

Estas notificaciones no podrán deshabilitarse por el usuario. ROSLYNDER determinará los canales obligatorios para cada evento. Por ejemplo, determinados eventos podrán requerir notificación dentro de ROSLYNDER y correo electrónico. La selección de canales será una regla del sistema y no una preferencia configurable por el usuario.

### Notificaciones de actividad

Corresponden a eventos relacionados con la interacción del usuario con las funcionalidades de ROSLYNDER.

Ejemplos posibles, sujetos a que las funcionalidades correspondientes estén definidas e implementadas:

* Comentarios en una publicación.
* Nuevos "Me gusta".
* Nuevos favoritos o guardados.
* Publicación próxima a vencer.
* Cambio de estado de una publicación.
* Otras novedades relacionadas con actividades del usuario.

El usuario podrá activar o desactivar los tipos de notificaciones de actividad que ROSLYNDER habilite y configurar los canales disponibles para cada una.

## Canales iniciales

Los canales considerados para el MVP son:

* Notificaciones dentro de ROSLYNDER.
* Correo electrónico.

La incorporación de nuevos canales podrá realizarse posteriormente.

## Reglas de negocio

### RN-PREF-01 — Configuración personal

El usuario autenticado puede configurar las preferencias de notificaciones asociadas a su propia cuenta.

### RN-PREF-02 — Configuración de notificaciones de actividad

El usuario puede activar o desactivar los tipos de notificaciones de actividad que ROSLYNDER permita configurar.

### RN-PREF-03 — Configuración de canales de actividad

El usuario puede seleccionar, para las notificaciones de actividad configurables, los canales que ROSLYNDER tenga disponibles.

### RN-PREF-04 — Notificaciones críticas de seguridad y cuenta

Las notificaciones críticas de seguridad y cuenta no pueden deshabilitarse por el usuario. ROSLYNDER determina los canales obligatorios para cada evento y mantiene habilitados dichos canales.

### RN-PREF-05 — Preferencias no alteran eventos

Modificar una preferencia de notificación no impide que el evento ocurra ni modifica la información registrada por el sistema. La preferencia únicamente determina la entrega de las notificaciones de actividad configurables.

### RN-PREF-06 — Notificaciones según funcionalidad

Los tipos de notificaciones disponibles dependerán de los eventos generados por las funcionalidades utilizadas por el usuario y habilitadas por ROSLYNDER.

### RN-PREF-07 — Independencia de roles

Las preferencias de notificaciones son independientes de los roles asignados al usuario.

### RN-PREF-08 — Aplicación de cambios

Los cambios realizados en las preferencias se aplicarán a las nuevas notificaciones generadas después de la modificación.

### RN-PREF-09 — Conservación de información

Las preferencias de notificación no modifican ni eliminan los datos personales, roles, publicaciones, productos u otra información asociada a la cuenta.

La consulta de notificaciones, su historial y el cambio de estado leído/no leído no forman parte de esta funcionalidad de configuración de preferencias.

---

# 02.4.2 — Preferencias de comunicación

## Objetivo

Permitir que el usuario configure sus preferencias respecto de las comunicaciones informativas y promocionales opcionales enviadas por ROSLYNDER.

Las comunicaciones necesarias para la seguridad, verificación, recuperación y funcionamiento de la cuenta son obligatorias y no dependen de las preferencias opcionales del usuario.

## Comunicaciones obligatorias

ROSLYNDER podrá enviar comunicaciones necesarias para:

* Verificación del correo electrónico.
* Recuperación de contraseña.
* Cambio de contraseña.
* Cambio de correo electrónico.
* Inicio de sesión o actividad de seguridad relevante.
* Bloqueo o suspensión de cuenta.
* Solicitud de eliminación de cuenta.
* Información necesaria para el funcionamiento del servicio.

Estas comunicaciones no podrán deshabilitarse mediante las preferencias opcionales.

## Comunicaciones opcionales

El usuario podrá aceptar o rechazar las comunicaciones opcionales que ROSLYNDER habilite, tales como:

* Novedades de ROSLYNDER.
* Nuevas funcionalidades.
* Información general sobre el servicio.
* Comunicaciones promocionales.
* Campañas comerciales futuras.

Las comunicaciones promocionales y comerciales no forman parte de una obligación del MVP y podrán incorporarse posteriormente.

La aceptación de comunicaciones opcionales no será un requisito para registrarse ni para utilizar las funcionalidades de ROSLYNDER. El usuario podrá modificar su preferencia posteriormente.

## Reglas de negocio

### RN-COM-01 — Configuración personal

El usuario autenticado puede configurar las preferencias de comunicación opcional asociadas a su cuenta.

### RN-COM-02 — Comunicaciones obligatorias

ROSLYNDER podrá enviar comunicaciones necesarias para la seguridad, verificación, recuperación y funcionamiento de la cuenta, independientemente de las preferencias opcionales del usuario.

### RN-COM-03 — Comunicaciones opcionales

El usuario puede aceptar o rechazar las comunicaciones informativas o promocionales que ROSLYNDER habilite.

### RN-COM-04 — No condicionamiento del servicio

Rechazar las comunicaciones opcionales no impedirá el registro ni limitará el uso de las funcionalidades de ROSLYNDER.

### RN-COM-05 — Separación de comunicaciones y notificaciones

Las preferencias de comunicación no modifican las preferencias de notificaciones de actividad ni las reglas de notificaciones críticas de seguridad.

### RN-COM-06 — Canales disponibles

Las comunicaciones se enviarán únicamente mediante los canales que ROSLYNDER tenga habilitados para cada tipo de comunicación.

### RN-COM-07 — Cambios de preferencias

Los cambios realizados por el usuario se aplicarán a las nuevas comunicaciones generadas después de la modificación.

### RN-COM-08 — Independencia de roles

Las preferencias de comunicación son independientes de los roles asignados al usuario.

### RN-COM-09 — Conservación de información

Modificar las preferencias de comunicación no modifica los datos personales, roles, publicaciones, productos ni demás información de la cuenta.

---

# 02.4.3 — Preferencia de ubicación

## Objetivo

Permitir que el usuario establezca, de manera opcional, una ubicación preferida que ROSLYNDER pueda utilizar como referencia para búsquedas y otras funcionalidades que dependan de ubicación.

La ubicación preferida no representa necesariamente la ubicación física actual del usuario y es independiente de sus datos personales.

## Diferencia entre ubicación personal y ubicación preferida

La ubicación registrada como dato personal representa información asociada al usuario.

La ubicación preferida representa el lugar que el usuario desea utilizar como referencia para determinadas funcionalidades.

Por ejemplo:

```text
Datos personales
Provincia: Guayas
Ciudad: Durán

Ubicación preferida
Provincia: Guayas
Ciudad: Guayaquil
```

La ubicación preferida puede ser diferente de la ubicación registrada como dato personal.

## Selección de ubicación

Para el MVP, si el usuario decide configurar esta preferencia, podrá seleccionar:

* Provincia.
* Ciudad.

La ciudad seleccionada debe corresponder a la provincia seleccionada.

La configuración de ubicación preferida es opcional. Si el usuario no establece una ubicación, ROSLYNDER realizará las búsquedas sin aplicar una ubicación preferida asociada a esa cuenta.

La utilización de geolocalización automática podrá incorporarse posteriormente como una funcionalidad independiente.

## Reglas de negocio

### RN-UBI-01 — Configuración opcional

El usuario autenticado puede establecer, modificar o dejar sin configurar una ubicación preferida.

### RN-UBI-02 — Independencia de datos personales

La ubicación preferida se gestiona independientemente de la dirección, provincia y ciudad registradas como datos personales.

### RN-UBI-03 — Relación provincia-ciudad

Cuando se configure una ubicación, la ciudad seleccionada debe pertenecer a la provincia seleccionada según las opciones válidas disponibles en ROSLYNDER.

### RN-UBI-04 — Modificación

El usuario puede modificar o dejar sin configurar su ubicación preferida cuando lo considere necesario.

### RN-UBI-05 — No modificación de datos personales

Configurar, modificar o dejar sin configurar la ubicación preferida no modifica la dirección, provincia ni ciudad registradas como datos personales.

### RN-UBI-06 — Uso como referencia

Cuando exista una ubicación preferida configurada, ROSLYNDER podrá utilizarla como referencia para funcionalidades que dependan de ubicación, como búsqueda o priorización de resultados.

### RN-UBI-07 — Ausencia de ubicación preferida

Si el usuario no configura una ubicación preferida, ROSLYNDER no aplicará una ubicación preferida asociada a esa cuenta en las búsquedas. Esto no impide que otras reglas funcionales de búsqueda, definidas independientemente, puedan aplicarse.

### RN-UBI-08 — No implica geolocalización

Establecer una ubicación preferida no implica que ROSLYNDER conozca la ubicación física actual del usuario.

### RN-UBI-09 — Geolocalización futura

La geolocalización automática podrá incorporarse posteriormente como una funcionalidad independiente y estará sujeta a sus propias reglas de privacidad y permisos.

---

## Flujo general

```text
Usuario inicia sesión
        ↓
Accede a "Preferencias"
        ↓
Sistema valida la sesión
        ↓
Usuario selecciona una categoría
        │
        ├── Notificaciones
        │       ↓
        │   Configura tipos de actividad y canales disponibles
        │   (las notificaciones críticas siguen las reglas de ROSLYNDER)
        │
        ├── Comunicación
        │       ↓
        │   Acepta o rechaza comunicaciones opcionales
        │
        └── Ubicación
                ↓
            Opcionalmente selecciona provincia y ciudad
        ↓
Sistema valida los cambios
        ↓
Guarda las preferencias
```

## Casos especiales

* Sesión no válida → solicitar nuevo inicio de sesión.
* Preferencia inválida → impedir el almacenamiento.
* Provincia y ciudad incompatibles → impedir el almacenamiento.
* Usuario intenta deshabilitar una notificación crítica → mantener habilitados los canales obligatorios definidos por ROSLYNDER.
* Usuario intenta deshabilitar una comunicación obligatoria → mantenerla habilitada.
* Usuario rechaza comunicaciones opcionales → conservar la decisión sin limitar el registro ni el uso del servicio.
* Usuario deja sin configurar o elimina su ubicación preferida → realizar búsquedas sin aplicar una ubicación preferida asociada a esa cuenta.
* Usuario modifica una preferencia → aplicar el cambio a las nuevas notificaciones de actividad o comunicaciones opcionales que correspondan.
* Error al guardar preferencias → informar al usuario sin revelar información técnica sensible.

## Consideraciones

Las preferencias representan configuraciones personales del usuario y no deben utilizarse para almacenar información que corresponda a otras áreas del sistema.

Se mantiene la siguiente separación conceptual:

```text
USUARIO
│
├── Datos personales
│
├── Estado de cuenta
│
├── Roles
│
├── Sesiones
│
└── Preferencias
       ├── Notificaciones
       │      ├── Actividad (configurable)
       │      └── Seguridad y cuenta (reglas de ROSLYNDER)
       ├── Comunicación
       │      ├── Obligatoria (no configurable)
       │      └── Opcional (configurable)
       └── Ubicación preferida (opcional)
```

La estructura física de almacenamiento de estas preferencias se determinará posteriormente durante el **análisis de datos y diseño de la base de datos**.

La consulta de notificaciones, su estado de lectura, el historial y la política de conservación de notificaciones y comunicaciones se definirán en las funcionalidades o análisis correspondientes, sin incluirlos como configuración de preferencias.
