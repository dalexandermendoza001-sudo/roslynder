# 02.1 — Consultar información personal

## Objetivo

Permitir que un usuario autenticado consulte la información personal asociada a su propia cuenta y un resumen de la información general de esta.

Esta función es exclusivamente de consulta. No permite modificar datos personales ni administrar roles, estado de cuenta, sesiones o perfiles comerciales.

## Información consultable

### Información personal

El usuario podrá consultar la información personal registrada y vigente:

* Nombres.
* Apellidos.
* Fecha de nacimiento.
* Teléfono.
* Dirección.
* Provincia.
* Ciudad.
* Correo electrónico.
* Nombre de usuario.

### Información general de la cuenta

Como información complementaria, el usuario podrá consultar:

* Estado actual de la cuenta.
* Rol o roles asignados.
* Fecha de registro.

Los roles deben mostrarse de forma que el usuario pueda identificar todos los que tiene asignados. Una cuenta puede tener los roles de comprador y vendedor simultáneamente.

### Información del perfil comercial

La consulta podrá indicar si el usuario tiene un perfil comercial:

* Si tiene uno o más perfiles comerciales, se podrá mostrar la información de identificación correspondiente, incluida la categoría comercial de cada perfil.
* Si todavía no tiene un perfil comercial, se podrá mostrar una sugerencia o acceso para iniciar su creación.

Esta información es complementaria. La creación y administración de perfiles comerciales no forman parte de esta función y se definirán en **04 — Perfil comercial**.

## Distinción entre cuenta, roles y perfil comercial

Para evitar confusiones entre conceptos:

* **Cuenta:** representa la cuenta del usuario en ROSLYNDER e incluye información como su estado y fecha de registro.
* **Rol:** determina las capacidades generales que tiene el usuario en la plataforma. Puede tener más de un rol, por ejemplo, comprador y vendedor.
* **Perfil comercial:** contiene la información de una actividad comercial asociada al usuario.
* **Categoría comercial:** clasifica la actividad del perfil comercial y se selecciona de las opciones habilitadas por ROSLYNDER. El usuario no crea libremente nuevas categorías desde esta función.

El tipo o categoría de negocio pertenece al perfil comercial, no a los datos generales de la cuenta.

## Reglas funcionales

### RF-USU-01 — Consulta de información propia

El usuario autenticado puede consultar únicamente la información personal y general asociada a su propia cuenta.

### RF-USU-02 — Información vigente

La información mostrada debe corresponder a los datos actuales registrados en la cuenta.

### RF-USU-03 — Separación de responsabilidades

La consulta de información personal y general de la cuenta no permite administrar:

* Estado de cuenta.
* Roles.
* Permisos.
* Sesiones.
* Perfiles comerciales.

Estas responsabilidades corresponden a sus respectivas funciones.

### RF-USU-04 — Consulta de roles

El usuario puede consultar todos los roles que tiene asignados, pero no puede modificarlos desde esta función.

### RF-USU-05 — Consulta del estado de cuenta

El usuario puede consultar el estado actual de su cuenta, pero no puede modificarlo directamente desde esta función.

### RF-USU-06 — Acceso autenticado

La consulta requiere una sesión autenticada y válida.

### RF-USU-07 — Protección de información

La información personal y general de una cuenta no debe quedar disponible para otros usuarios mediante esta función.

### RF-USU-08 — Consulta del perfil comercial

La función puede mostrar si el usuario dispone de un perfil comercial y, cuando corresponda, información de identificación y su categoría comercial. Esta consulta no habilita la creación ni modificación del perfil.

### RF-USU-09 — Acceso a la creación del perfil comercial

Si el usuario no dispone de un perfil comercial, el sistema puede mostrar una sugerencia o acceso para iniciar su creación. La creación se realizará mediante la funcionalidad correspondiente a **04 — Perfil comercial**.

## Flujo principal

```text
Usuario inicia sesión
        ↓
Accede a su perfil
        ↓
Selecciona "Información personal"
        ↓
Sistema valida la sesión
        ↓
Sistema obtiene la información propia
        ↓
Muestra información personal
        ↓
Muestra estado, roles y fecha de registro
        ↓
Comprueba si existe perfil comercial
        ↓
Muestra sus datos de identificación
o una sugerencia para crearlo
```

## Casos especiales

* Sesión no válida → solicitar nuevo inicio de sesión.
* Cuenta sin información opcional → mostrar únicamente los datos disponibles.
* Usuario sin perfil comercial → mostrar la opción para iniciar su creación.
* Error al consultar información → informar al usuario sin revelar información técnica sensible.
* Usuario intenta consultar información de otra cuenta → denegar el acceso.

## Consideraciones

Esta función permite consultar la información actual, pero no modificarla.

* La modificación de los datos personales corresponde a **02.2 — Modificar información personal**.
* La gestión general de la cuenta corresponde a **02.3 — Gestionar cuenta**.
* La creación y administración de perfiles comerciales corresponde a **04 — Perfil comercial**.

La consulta de roles, estado de cuenta y datos de identificación del perfil comercial es únicamente informativa; no transfiere a esta función la responsabilidad de administrarlos.
