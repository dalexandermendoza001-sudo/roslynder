# 02.2 — Modificar información personal

## Objetivo

Permitir que un usuario autenticado modifique la información personal asociada a su propia cuenta, aplicando las validaciones y controles correspondientes según el tipo de dato.

Esta función no permite modificar roles, permisos, estado de cuenta, nombre de usuario ni contraseña. Tampoco administra información comercial.

## Información modificable

### Datos de modificación directa

El usuario podrá modificar:

* Nombres.
* Apellidos.
* Fecha de nacimiento.
* Dirección.
* Provincia.
* Ciudad.
* Teléfono.

Los cambios de estos datos se guardan después de superar las validaciones correspondientes. La validación del teléfono comprueba el formato establecido para ROSLYNDER; no implica que exista actualmente un proceso de verificación por SMS.

### Dato que requiere verificación

El cambio de correo electrónico requiere verificar la nueva dirección antes de convertirla en el correo principal y verificado de la cuenta.

Mientras la nueva dirección esté pendiente de verificación, el correo actualmente verificado seguirá siendo el correo válido de la cuenta.

### Datos restringidos

* **Nombre de usuario:** no podrá modificarse mediante la función normal de modificación de información personal, de acuerdo con la regla definida durante el registro.
* **Contraseña:** no forma parte de esta función. Su modificación corresponde a una función independiente de seguridad.

## Reglas funcionales

### RF-USU-10 — Modificación de información propia

El usuario autenticado puede modificar únicamente la información personal asociada a su propia cuenta.

### RF-USU-11 — Campos modificables

El sistema debe permitir modificar únicamente los campos habilitados para modificación en esta función.

### RF-USU-12 — Validación de información

Los nuevos valores deben cumplir las validaciones establecidas para cada tipo de dato antes de ser almacenados.

### RF-USU-13 — Modificación de nombres y apellidos

El usuario puede solicitar modificaciones de sus nombres y apellidos. Los cambios deben conservar información suficiente para permitir su trazabilidad.

### RF-USU-14 — Independencia de información comercial

Modificar nombres o apellidos no modifica automáticamente el nombre comercial, los perfiles comerciales, las publicaciones, los productos, los menús ni otra información asociada a las actividades comerciales del usuario.

### RF-USU-15 — Provincia y ciudad

La provincia y la ciudad seleccionadas deben corresponder entre sí según las opciones válidas disponibles en ROSLYNDER.

### RF-USU-16 — Dirección

La dirección ingresada debe cumplir las validaciones establecidas por ROSLYNDER. Los criterios detallados de formato y longitud se definirán antes de implementar esta validación.

### RF-USU-17 — Teléfono

El número telefónico debe cumplir el formato establecido para ROSLYNDER. Para el registro se definió un formato de nueve dígitos numéricos correspondiente a teléfonos móviles de Ecuador.

La comprobación del formato no debe confundirse con la verificación de posesión del número. Un mecanismo de verificación por SMS u otro canal queda pendiente de definición y no se considera requisito de esta función por ahora.

### RF-USU-18 — Solicitud de cambio de correo

El usuario autenticado puede solicitar el cambio de su correo electrónico proporcionando una nueva dirección. El sistema debe comprobar que la dirección no esté asociada a otra cuenta y generar un proceso específico para verificarla.

### RF-USU-19 — Conservación del correo vigente

Mientras la nueva dirección no haya sido verificada correctamente, el correo actualmente verificado continuará siendo el correo principal y válido de la cuenta.

La solicitud pendiente no debe reemplazar anticipadamente el correo vigente ni permitir que una dirección no verificada se considere verificada.

### RF-USU-20 — Correo electrónico único

El nuevo correo electrónico no puede estar asociado a otra cuenta registrada en ROSLYNDER. La comprobación debe realizarse en el servidor.

### RF-USU-21 — Verificación específica del cambio de correo

La verificación de un cambio de correo debe distinguirse de la verificación inicial de una cuenta.

El proceso inicial de verificación cambia el estado de una cuenta de **Pendiente de verificación** a **Activa**. En cambio, la verificación de cambio de correo debe confirmar la nueva dirección de una cuenta que ya puede encontrarse **Activa**, sin modificar por sí misma el estado de la cuenta.

El proceso específico deberá comprobar que la solicitud de cambio corresponda a la cuenta autenticada, que la nueva dirección siga disponible y que el mecanismo de verificación sea válido y vigente.

### RF-USU-22 — Confirmación del cambio de correo

El nuevo correo solo sustituirá al correo principal cuando la verificación haya finalizado correctamente. Una vez confirmado el cambio, el sistema debe actualizar el correo principal y registrar la fecha y hora de confirmación.

### RF-USU-23 — Solicitud de cambio pendiente

Una solicitud de cambio de correo que todavía no haya sido verificada no debe alterar el correo principal vigente. El usuario debe poder identificar que existe una solicitud pendiente.

Las reglas sobre vigencia de la solicitud, cancelación y sustitución por una nueva solicitud se mantienen pendientes de definición.

### RF-USU-24 — Nombre de usuario restringido

El nombre de usuario no podrá modificarse mediante la función normal de modificación de información personal, conforme a la regla de permanencia establecida en el registro.

### RF-USU-25 — Contraseña independiente

La modificación de la contraseña se realizará mediante una función independiente de seguridad.

### RF-USU-26 — Trazabilidad de modificaciones

El sistema debe conservar, cuando corresponda, información suficiente para auditar los cambios realizados en los datos personales, incluyendo el tipo de dato modificado y la fecha y hora del cambio.

La definición de los datos históricos concretos y su almacenamiento corresponde al análisis de datos y diseño de la base de datos.

### RF-USU-27 — Independencia de roles

Modificar información personal no modifica los roles asignados al usuario.

### RF-USU-28 — Independencia del estado de cuenta

Modificar información personal no modifica el estado actual de la cuenta. La verificación de una nueva dirección de correo tampoco debe activar, desbloquear, suspender o reactivar la cuenta por sí misma.

### RF-USU-29 — Actualización independiente de campos

Cuando el usuario modifique varios datos en una misma operación, el sistema debe validar cada campo y evitar que una solicitud de verificación pendiente para el correo bloquee innecesariamente los cambios válidos de otros datos.

Los cambios de modificación directa podrán guardarse si superan sus validaciones. El nuevo correo permanecerá pendiente hasta completar su propio proceso de verificación.

## Flujo principal de modificación

```text
Usuario inicia sesión
        ↓
Accede a su perfil
        ↓
Selecciona "Modificar información personal"
        ↓
Sistema valida la sesión
        ↓
Usuario modifica uno o varios campos permitidos
        ↓
Sistema valida cada campo
        ↓
¿Los datos de modificación directa son válidos?
        ├── No → Informar errores y solicitar corrección
        │
        └── Sí → Guardar los cambios válidos
                    ↓
             ¿Solicitó cambiar el correo?
                    ├── No → Mostrar resultado
                    │
                    └── Sí → Iniciar proceso específico
                              de verificación del nuevo correo
```

## Flujo específico de cambio de correo electrónico

```text
Usuario autenticado solicita cambiar su correo
        ↓
Ingresa la nueva dirección
        ↓
Sistema valida formato y disponibilidad
        ↓
¿La dirección está disponible?
        ├── No → Rechazar la solicitud
        │
        └── Sí
             ↓
       Registrar solicitud pendiente
             ↓
       Mantener el correo vigente
             ↓
       Enviar mecanismo de verificación
       a la nueva dirección
             ↓
       Usuario confirma la nueva dirección
             ↓
       Sistema valida la solicitud y la prueba
       de verificación
             ↓
       ¿La verificación es válida?
          ├── No → No modificar el correo vigente
          │
          └── Sí → Actualizar correo principal
                    ↓
              Registrar la confirmación
```

Este proceso es independiente de la verificación inicial de registro documentada en **01 — Autenticación**. Los detalles del mecanismo, la vigencia del enlace o código y los límites de solicitudes deberán definirse en el análisis específico de seguridad antes de implementar el proceso.

## Casos especiales

* **Sesión no válida:** solicitar un nuevo inicio de sesión.
* **Información inválida:** informar el campo que debe corregirse y no guardar ese valor.
* **Provincia y ciudad incompatibles:** impedir el almacenamiento de esa combinación.
* **Dirección no válida:** informar el criterio que no se cumple.
* **Teléfono con formato incorrecto:** impedir el almacenamiento del número.
* **Correo electrónico ya registrado:** impedir la solicitud de cambio.
* **Nueva dirección pendiente de verificación:** mantener el correo actualmente verificado como correo principal.
* **Verificación de correo inválida o vencida:** no reemplazar el correo vigente.
* **Error durante la actualización:** evitar guardar una operación parcial inconsistente e informar el resultado.
* **Usuario intenta modificar un campo restringido:** impedir la modificación.
* **Usuario intenta modificar información de otra cuenta:** denegar el acceso.

## Consideraciones y decisiones pendientes

La información personal representa los datos del usuario como persona dentro de ROSLYNDER. La información comercial se administra independientemente mediante **04 — Perfil comercial**.

Los cambios personales no deben modificar automáticamente publicaciones, productos, menús u otros elementos comerciales asociados al usuario.

Antes de implementar, quedan por definir:

* Vigencia del mecanismo de verificación del nuevo correo.
* Si la verificación utilizará un enlace, un código u otro mecanismo.
* Límites de solicitudes y reenvíos.
* Si el usuario podrá cancelar una solicitud pendiente.
* Qué sucede cuando el usuario solicita otro cambio mientras existe una solicitud pendiente.
* Si se notificará al correo anterior cuando se solicite y cuando se confirme el cambio.
* Reglas detalladas de formato y longitud de la dirección.
* Si el teléfono tendrá un proceso de verificación independiente.

El historial y la trazabilidad se detallarán posteriormente durante el **análisis de datos y diseño de la base de datos**.
