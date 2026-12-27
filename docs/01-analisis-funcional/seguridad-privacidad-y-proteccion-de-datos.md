# Seguridad, privacidad y protección de datos

**Proyecto:** ROSLYNDER  
**Fase:** análisis funcional  
**Estado:** requisitos aprobados conceptualmente  
**Fecha de actualización:** 2026-12-21  
**Puntos:** 587–603, 704–730 y 843–897  
**Fuente:** decisiones confirmadas por el usuario durante el análisis funcional.  
**Alcance:** especificación funcional; no representa controles implementados ni certifica cumplimiento legal o técnico.

## Propósito

Establecer requisitos para proteger cuentas, información personal y comercial, operaciones, archivos, comunicaciones, bases de datos e infraestructura de ROSLYNDER. El diseño deberá coordinarse con autenticación, roles y permisos, auditoría, continuidad, proveedores externos y obligaciones legales aplicables en Ecuador.

## Requisitos aprobados

### 587. Política de protección de datos
Recopilar únicamente los datos necesarios para cada finalidad; explicar su uso; limitar el acceso; proteger datos almacenados y transmitidos; definir conservación; gestionar solicitudes de acceso, corrección y eliminación cuando corresponda; y registrar accesos y operaciones sensibles. La política y los procesos deberán validarse frente a las obligaciones legales aplicables en Ecuador.

### 588. Control de acceso a la información
Aplicar acceso según rol, función, negocio y sucursal. Un comprador consulta sus pedidos; un vendedor accede a la información necesaria para atenderlos; un encargado opera dentro del alcance asignado; un cajero no obtiene por defecto permisos financieros administrativos; y el personal técnico no accede automáticamente a toda la información privada. Los permisos serán revisables, modificables y revocables, con historial.

### 589. Autenticación segura
Almacenar contraseñas mediante funciones de hash adecuadas, nunca en texto legible; verificar correo; contemplar autenticación de dos factores (2FA) para cuentas y operaciones sensibles; proteger contra intentos repetidos; recuperar contraseñas de forma segura; administrar sesiones; alertar accesos sospechosos y reforzar la protección de administradores. La obligatoriedad y configuración de 2FA dependerán del riesgo y de decisiones posteriores.

### 590. Protección de sesiones y dispositivos
Permitir consultar sesiones activas, dispositivo, navegador y fecha del último acceso; cerrar una sesión o todas las demás; alertar accesos nuevos o inusuales; revocar sesiones tras cambios de contraseña y cerrar sesiones por inactividad conforme a un plazo que se definirá. Proteger identificadores de sesión contra robo, fijación y reutilización indebida.

### 591. Protección contra ataques automatizados
Detectar y limitar intentos masivos de inicio de sesión, creación automatizada de cuentas, spam, mensajes/comentarios masivos, clics artificiales, consultas excesivas y solicitudes diseñadas para sobrecargar servicios. Contemplar límites de solicitudes (rate limiting), CAPTCHA cuando exista riesgo, detección de patrones y bloqueos temporales proporcionales. La actividad sospechosa no implica culpabilidad automática; deben existir revisión y apelación para medidas relevantes.

### 592. Protección de comunicaciones y datos transmitidos
Proteger comunicaciones de usuarios y entre componentes mediante HTTPS/TLS y configuraciones seguras; proteger intercambios entre React, Laravel, base de datos y proveedores externos; validar certificados y conexiones; proteger tokens y credenciales; evitar contraseñas, códigos y datos sensibles en URL; y evitar que los mensajes de error revelen información interna.

### 593. Validación y protección de datos de entrada
Validar en el backend la información recibida de usuarios, aplicaciones y proveedores antes de procesarla o almacenarla. Prevenir inyección SQL, XSS, manipulación de precios, cantidades e identificadores, archivos peligrosos y solicitudes para acceder a datos ajenos. React puede validar para mejorar la experiencia, pero Laravel y las reglas del servidor son la autoridad. Las operaciones críticas se comprobarán con datos confiables del servidor; por ejemplo, el precio de un pedido no se aceptará solo porque lo envíe el navegador.

### 594. Protección de archivos y documentos
Gestionar de forma segura imágenes de productos, perfiles y negocios, documentos de verificación, comprobantes, adjuntos de soporte y archivos de mensajería. Validar el tipo real y no solo la extensión; limitar tamaño y formatos; analizar contenido malicioso; impedir ejecución en el servidor; restringir documentos privados; controlar descargas y accesos; mantener respaldos y reglas de conservación; y registrar operaciones relevantes.

### 595. Protección de la base de datos
Restringir conexiones a servicios autorizados; separar usuarios y permisos de base de datos según función; proteger credenciales; utilizar consultas parametrizadas; cifrar información sensible cuando corresponda; proteger respaldos; registrar operaciones administrativas y dificultar modificaciones/eliminaciones no autorizadas. Laravel utilizará credenciales con privilegios mínimos, no una cuenta total para todas las operaciones.

### 596. Uso de mecanismos avanzados de base de datos
Evaluar y utilizar de forma controlada triggers, procedimientos almacenados, funciones y vistas SQL cuando aporten integridad, trazabilidad, rendimiento o simplifiquen consultas especializadas. Documentarlos, probarlos y mantenerlos bajo control de versiones en Git. Evitar duplicar reglas de negocio entre Laravel y la base de datos para prevenir inconsistencias. Su uso concreto se definirá durante el diseño de datos y arquitectura.

### 597. Protección contra modificaciones no autorizadas
Verificar permisos antes de modificar información; restringir cambios de precios, inventario y pedidos según roles; proteger registros financieros confirmados; conservar valores anteriores y nuevos para cambios sensibles; registrar autor, fecha, motivo y resultado; requerir autorización adicional para operaciones críticas; y permitir correcciones auditadas sin borrar el historial original.

### 598. Protección contra eliminación accidental o maliciosa
Solicitar confirmación para eliminaciones importantes; utilizar eliminación lógica cuando corresponda; permitir recuperación dentro de plazos autorizados; restringir la eliminación de pedidos, pagos y movimientos confirmados; registrar quién solicita y autoriza eliminaciones; mantener respaldos independientes; y realizar eliminación definitiva conforme a conservación y obligaciones legales. Proteger especialmente los registros de auditoría.

### 599. Registro y monitoreo de eventos de seguridad
Mantener registros protegidos de inicios de sesión fallidos, accesos desde dispositivos desconocidos, cambios de contraseñas y permisos, modificaciones sensibles, intentos no autorizados, bloqueos, operaciones administrativas y eventos de proveedores. Registrar, según corresponda, fecha/hora, usuario o proceso, evento, IP, recurso, resultado y nivel de riesgo. Restringir el acceso y la alteración de los registros. No guardar contraseñas, códigos de verificación ni secretos en logs.

### 600. Detección y gestión de incidentes de seguridad
Establecer un procedimiento que cubra detección, clasificación, contención, investigación, recuperación, comunicación/notificación y prevención. Aplicarlo ante robo de cuentas, filtraciones, accesos indebidos a bases de datos, ataques a servidores, manipulación de pedidos/transacciones y fallos de proveedores. Conservar evidencias e historial de las acciones realizadas.

### 601. Plan de respuesta ante filtraciones de datos
Ante exposición de información, identificar datos y personas afectadas, determinar alcance y origen, revocar accesos o credenciales comprometidas, proteger cuentas, evaluar riesgos, notificar a afectados y autoridades cuando corresponda conforme a la legislación ecuatoriana y documentar medidas correctivas.

### 602. Protección contra vulnerabilidades del software
Revisar dependencias de React, Laravel, PHP, MySQL/MariaDB y demás componentes; detectar bibliotecas desactualizadas o vulnerables; evaluar y aplicar actualizaciones; analizar código automáticamente cuando sea viable; probar seguridad antes de publicar; revisar configuración del servidor; priorizar por gravedad; y documentar correcciones e historial en Git. Las herramientas concretas de auditoría y pentesting se evaluarán posteriormente.

### 603. Pruebas de seguridad antes de publicar versiones
Antes de pasar versiones relevantes a producción, ejecutar pruebas de autenticación y permisos, aislamiento entre usuarios, inyección SQL y XSS, archivos, sesiones y recuperación, API, dependencias, y operaciones críticas (pedidos, inventario y pagos). Registrar hallazgos y correcciones y exigir aprobación antes del despliegue. Realizar pruebas en un entorno separado de producción con datos de prueba.

## Criterios transversales

- Aplicar mínimo privilegio, separación de funciones y acceso temporal cuando corresponda.
- No almacenar contraseñas en texto legible, CVV, códigos de verificación ni secretos en código, Git o logs.
- Conservar evidencia y trazabilidad; las correcciones no deben borrar el registro original.
- Diferenciar alerta, sospecha e incidente confirmado; evitar sanciones automáticas sin revisión.
- Coordinar seguridad con autenticación, roles y permisos, auditoría, gestión de proveedores, respaldos y continuidad.
- Diseñar privacidad desde el inicio y limitar acceso a datos personales y documentos.
- Validar las obligaciones legales y los plazos de conservación con asesoría competente en Ecuador; este documento no constituye dictamen legal.

## Pendientes para etapas posteriores

Definir clasificación y catálogo de datos, bases legales/finalidades, plazos de conservación y eliminación, factores y métodos 2FA, tiempos de sesión, umbrales de rate limiting, niveles de servicio y escalamiento de incidentes, herramientas de análisis, criterios de aceptación de pruebas, responsables, evidencias, objetivos de cifrado y arquitectura de secretos. No se fijan proveedores, productos ni configuraciones técnicas en esta etapa.

## Estado y límites

Los puntos 587–603 fueron aprobados conceptualmente por el usuario el 2026-12-19. No implican implementación, certificación de seguridad, selección de proveedores ni inclusión automática en el MVP.


## Consolidación adicional — puntos 898–900 (2026-12-20)

Los siguientes requisitos amplían la seguridad de las comunicaciones, las notificaciones automatizadas y las operaciones administrativas privilegiadas. Se incorporan al mismo documento para mantener un único punto de referencia funcional de seguridad.

### 898. Seguridad de las comunicaciones internas entre usuarios

Restringir cada conversación a sus participantes autorizados y comprobar la identidad, los permisos y la relación de cada usuario con el negocio, publicación o pedido asociado. Proteger el contenido y sus archivos adjuntos contra lectura, modificación o descarga por terceros no autorizados. Incorporar mecanismos para bloquear y denunciar usuarios, limitar spam y abuso, y permitir la revisión de reportes. Conservar evidencias relevantes para disputas conforme a reglas de acceso, finalidad y retención; cualquier acceso administrativo deberá estar limitado, justificado y auditado. Definir plazos de conservación y eliminación, y evaluar la compatibilidad entre cifrado de extremo a extremo, moderación, resolución de disputas y obligaciones legales antes de elegir una solución técnica.

### 899. Seguridad de las notificaciones y mensajes automatizados

Asegurar que las notificaciones sean generadas por servicios autorizados y dirigidas únicamente a destinatarios legítimos. Proteger plantillas, configuraciones, credenciales y enlaces; validar los destinos para evitar suplantación, redirecciones maliciosas y exposición de información privada. No incluir contraseñas, códigos de verificación, tokens ni datos financieros sensibles en mensajes o URL. Prevenir envíos duplicados, abuso de canales y campañas no autorizadas; registrar intentos, resultados y errores de entrega sin almacenar secretos. Diferenciar notificaciones operativas, de seguridad y comerciales, respetando las preferencias y reglas aplicables a cada categoría. Los enlaces a información privada deberán llevar al dominio oficial y exigir autenticación y autorización antes de mostrarla.

### 900. Seguridad de las operaciones administrativas privilegiadas

Proteger las operaciones de administradores y personal con privilegios elevados mediante permisos específicos, mínimo privilegio y separación de responsabilidades. Exigir autenticación reforzada o reautenticación según el riesgo; aplicar confirmaciones adicionales a cambios críticos; y registrar actor, fecha, recurso, motivo, valores anteriores y nuevos, resultado y autorizaciones relacionadas. Evitar que una cuenta amplíe por sí sola sus propios privilegios sin un proceso independiente autorizado. Restringir el acceso a datos personales, información financiera y controles técnicos según la función asignada; permitir revocar privilegios y sesiones; y revisar actividades administrativas anómalas. Los perfiles administrativos mencionados en el análisis son orientativos: la matriz definitiva de permisos y los flujos de doble aprobación quedan pendientes de diseño.

## Decisiones y límites de esta consolidación

Los puntos 898–900 fueron aprobados conceptualmente por el usuario el 2026-12-20. Complementan los requisitos anteriores de comunicaciones, notificaciones, panel administrativo, operaciones críticas, control de acceso y auditoría. No implican implementación, selección de proveedor, elección de cifrado de extremo a extremo, definición de plazos de conservación ni inclusión automática en el MVP.


## Consolidación funcional — puntos 843–897 (2026-12-20)

**843. Autenticación y autorización.** Identidad, sesiones, recuperación, roles, permisos, propiedad de recursos, bloqueos y revocación; Laravel autoriza en servidor.

**844. Cifrado y protección de datos.** TLS, cifrado de datos confidenciales según riesgo, hash de contraseñas y protección de claves, tokens y respaldos.

**845. Auditoría y trazabilidad.** Registrar acciones, responsables, fechas, recursos, cambios, pedidos, pagos y permisos; preservar historial sin secretos en logs.

**846. Control de acceso.** Permisos CRUD y alcance por cuenta, negocio y sucursal; mínimo privilegio y revocación.

**847. Seguridad web.** Prevenir SQLi, CSRF, XSS, fallos de sesión, archivos peligrosos y validación insuficiente; pruebas alineadas con OWASP.

**848. Seguridad de infraestructura/redes.** Firewall, puertos, certificados, redes, accesos administrativos, parches, tráfico y acceso remoto.

**849. Protección contra ataques.** Prevenir, detectar y responder a fuerza bruta, DDoS y amenazas; alertas y controles proporcionales.

**850. Seguridad de cuentas.** Contraseñas, intentos, bloqueos, recuperación, sesiones, notificaciones, MFA y revocación.

**851. Seguridad comercial.** Validar identidad, permisos, propiedad, precios, cantidades, inventario, pedidos, comisiones y pagos; idempotencia y auditoría.

**852. Seguridad de archivos.** Validar formato real, tamaño y contenido; analizar, impedir ejecución, restringir descargas y registrar accesos.

**853. Seguridad de sesiones.** Identificadores, renovación, expiración, cierre remoto y revocación al cambiar contraseña; alertar nuevos dispositivos y permitir revisar/cerrar sesiones.

**854. Conexiones seguras.** Proteger React–Laravel–DB y proveedores con HTTPS/TLS, certificados y secretos; no exponer credenciales ni información interna.

**855. Contraseñas y credenciales.** Hash robusto como Argon2id, recuperación segura, OTP cuando proceda, secretos protegidos y MFA administrativo según riesgo.

**856. Seguridad de base de datos.** Conexiones y permisos mínimos, no exponer DB públicamente, consultas parametrizadas, respaldos y aislamiento por negocio.

**857. Copias y recuperación.** Copias independientes protegidas, retención y pruebas de restauración e integridad.

**858. Integraciones externas.** Evaluar proveedores, permisos mínimos, secretos, validación de datos/firmas, idempotencia y registros.

**859. Panel administrativo.** MFA según riesgo, permisos diferenciados, confirmaciones, auditoría y control de cambios críticos.

**860. Operaciones críticas.** Reautenticación, permisos específicos, confirmaciones, trazabilidad y controles de concurrencia/abuso.

**861. Configuración y variables de entorno.** Separar ambientes, proteger archivos de configuración y evitar secretos en Git o errores públicos.

**862. Dependencias.** Inventario de versiones, CVE, procedencia y compatibilidad; probar actualizaciones y conservar lockfiles.

**863. Ingeniería social.** Prevenir phishing/suplantación; nunca pedir contraseñas/códigos; reportes y recuperación.

**864. Ciclo de vida seguro.** Clasificar datos, limitar accesos, proteger transmisión/almacenamiento, retener lo necesario y eliminar/anonimizar cuando proceda.

**865. Alojamiento seguro.** Proveedor, firewall, actualizaciones, puertos, accesos, ambientes, monitoreo y recuperación.

**866. Seguridad física.** Acceso a equipos y dispositivos administrativos, pérdida/robo, respaldos y destrucción de medios.

**867. Redes internas.** Restringir servicios y puertos; DB en red privada y accesos internos supervisados.

**868. Malware.** Analizar archivos, aislar amenazas, impedir ejecución, actualizar equipos y documentar incidentes.

**869. DoS/DDoS.** Detectar tráfico anormal, límites y filtrado, proteger funciones críticas y evitar bloqueos indiscriminados de redes compartidas.

**870. Bots.** Detectar automatización abusiva; rate limits y CAPTCHA según riesgo; distinguir bots legítimos.

**871. Zero-day.** Vigilar avisos, identificar componentes, evaluar exposición, mitigar temporalmente, corregir, probar y documentar.

**872. Parches.** Vigilar PHP, Laravel, React, dependencias, SO y kernel; probar, respaldar, desplegar y verificar.

**873. Vulnerabilidades.** SAST, DAST, SCA y pruebas autorizadas; clasificar, corregir y repetir pruebas.

**874. Divulgación responsable.** Canal confidencial, registro, investigación, coordinación de correcciones y reglas de pruebas autorizadas.

**875. Continuidad ante incidentes.** Priorizar servicios, procedimientos, protección de datos, comunicación y validación antes de volver a producción.

**876. Seguridad móvil.** Sesiones, dispositivos perdidos, almacenamiento, permisos, actualizaciones y conexiones; considerar futura app móvil.

**877. Cadena de suministro.** Procedencia de dependencias, proveedores, paquetes, build y releases; accesos e integridad.

**878. Desarrollo seguro.** Seguridad desde análisis/diseño hasta programación, revisión, pruebas, corrección y mantenimiento.

**879. Entornos seguros.** Separar desarrollo/pruebas/producción, usar datos ficticios o anonimizados y credenciales independientes.

**880. Despliegues seguros.** Autorizar releases, verificar Git, pruebas, dependencias, secretos, migraciones, respaldos y rollback.

**881. Seguridad de API.** Autenticación, autorización, propiedad, parámetros, rate limiting, errores, exposición de datos y versiones.

**882. Webhooks.** Firmas/autenticidad, payloads, idempotencia, reintentos y verificación del estado real de la operación.

**883. Almacenamiento cloud.** Permisos, enlaces temporales, cifrado, integridad, respaldos, cuotas y logs; diferenciar archivos públicos/privados.

**884. DNS y dominios.** Proteger registrador, MFA, renovación, bloqueo de transferencia, DNS, DNSSEC y cambios.

**885. Correo corporativo.** Cuentas protegidas, SPF, DKIM, DMARC, MFA, límites y respuesta a compromisos.

**886. Certificados y TLS.** Certificados válidos, renovación, claves privadas, configuración TLS y revocación.

**887. Claves criptográficas.** Inventariar, generar y proteger claves; mínimo acceso, rotación, revocación y migración.

**888. Datos en tránsito y reposo.** TLS y cifrado de almacenamiento/respaldos según riesgo; contraseñas como hash, no cifrado reversible.

**889. Información en memoria.** Minimizar permanencia de secretos, restringir procesos y evitar volcados con credenciales.

**890. Seguridad de logs.** Acceso restringido, no secretos, integridad, retención, auditoría de consultas y respaldos.

**891. IA segura y privada.** Limitar datos/permisos, evaluar proveedores, prevenir prompt injection, validar resultados, registrar uso y permitir supervisión/desactivación.

**892. Privacidad en búsquedas.** Proteger parámetros e historial, evitar inyección y abuso, minimizar retención y agregar datos cuando baste.

**893. Geolocalización.** Permisos y finalidad; ubicación manual cuando baste; limitar precisión y acceso a coordenadas personales.

**894. Datos de menores.** Edad mínima y controles conforme a ley; minimizar datos y revisar representación, comunicaciones, contenido y publicidad.

**895. Identidad digital.** Distinguir verificación de cuenta/contacto, perfil comercial e identidad/representación legal; prevenir suplantación y proteger recuperación.

**896. Reputación y valoraciones.** Operaciones válidas, prevención de duplicados/manipulación, denuncia, revisión y apelación.

**897. Redes sociales.** Permisos mínimos, tokens protegidos, respuestas validadas, logs y desconexión; empezar con enlaces compartidos y evaluar integraciones profundas.

Los puntos 843–897 fueron aprobados conceptualmente; no implican implementación, certificación, selección de proveedor ni inclusión automática en el MVP.


## Fragmento recuperado de la conversación — seudonimización y anonimización (2026-12-20)

**Estado de trazabilidad:** contenido recuperado por el usuario desde el apartado 38 de la cadena de conversación. Se incorpora como decisión/conocimiento funcional, pero no se le asigna todavía un número de requisito porque el fragmento no identifica el número original.

La **seudonimización** sustituye identificadores directos por otros valores. La relación con la persona todavía puede reconstruirse mediante información adicional, que debe mantenerse separada y protegida.

**Ejemplo comercial:** para analizar cuántos pedidos se realizan en Guayaquil durante cada mes, ROSLYNDER no necesita utilizar nombres, teléfonos ni correos de compradores. Las estadísticas pueden calcularse con información agregada o efectivamente anonimizada. Para estudiar patrones de comportamiento sin exponer directamente la identidad, se puede utilizar seudonimización con controles de acceso y protección de la información adicional que permitiría reidentificar a la persona.

**Distinción importante:** los datos seudonimizados continúan siendo datos personales cuando existe posibilidad razonable de vincularlos con una persona mediante información adicional. Los datos anonimizados dejan de ser identificables solo cuando la anonimización es suficientemente irreversible en el contexto y no resulta razonablemente posible reidentificar a las personas. La agregación reduce exposición, pero también debe evaluarse el riesgo de identificación en grupos pequeños o combinaciones de atributos.

**Criterios funcionales:**
- Preferir estadísticas agregadas cuando el análisis no requiera registros individuales.
- No incluir identificadores directos en informes o métricas si no son necesarios.
- Mantener separada y restringida la información que vincula seudónimos con cuentas reales.
- Limitar finalidad, acceso, conservación y exportación de datos seudonimizados.
- Evaluar el riesgo de reidentificación antes de compartir conjuntos de datos.

Este fragmento complementa los requisitos de privacidad, inventario/ciclo de vida de datos, analítica y seguridad. No representa una aprobación de herramientas concretas ni una implementación técnica.


## Requisito recuperado — punto 704 (2026-12-21)

**704. Gestión de conservación y retención de información — aprobado conceptualmente.**

ROSLYNDER deberá establecer políticas para determinar cuánto tiempo se conservarán los diferentes tipos de información almacenados en la plataforma. Los períodos serán diferenciados según la naturaleza y finalidad de los datos:

- **Cuentas de usuarios:** mientras la cuenta exista y según las obligaciones aplicables.
- **Pedidos:** según las necesidades comerciales y los plazos legales correspondientes.
- **Facturación:** según las obligaciones tributarias.
- **Logs técnicos:** durante un período limitado, definido por su utilidad operativa y de seguridad.
- **Auditorías:** conservación protegida durante el período establecido.
- **Archivos temporales:** eliminación periódica y controlada.

La eliminación de una publicación no exige borrar inmediatamente todo su historial cuando existan motivos legítimos para conservar registros necesarios para auditoría, seguridad o resolución de disputas.

Se respetarán la Ley Orgánica de Protección de Datos Personales de Ecuador (LOPDP), los derechos de los titulares y las obligaciones de eliminación o conservación que correspondan. **No se establecen todavía períodos definitivos**; se determinarán por categoría de información y con validación legal/tributaria cuando corresponda.

La aprobación es funcional: no fija plazos concretos, no constituye un dictamen legal ni implica implementación o inclusión automática en el MVP.

## Consolidación funcional — puntos 705–730 (2026-12-21)

**Fase:** análisis funcional. **Estado:** puntos 705–730 aprobados conceptualmente según el PDF fuente. **Alcance:** requisitos funcionales; no significa que estén implementados, que formen parte automáticamente del MVP ni que exista certificación de cumplimiento.  
**Fuente: PDF «Recuperación (1).pdf», adjunto en esta conversación (53 páginas; puntos 705–755; archivo recibido el 2026-12-21). Se conserva la distinción entre aprobación conceptual y decisiones técnicas pendientes. Los puntos 728 y 729 aparecen repetidos parcialmente por la continuidad/duplicación de páginas del PDF y se consolidan una sola vez.**

### Privacidad y protección de datos

- **705. Anonimización y seudonimización:** utilizar datos anonimizados o agregados para estadísticas cuando no se necesite identificar personas; usar seudonimización para análisis cuando sea útil conservar una posibilidad de vinculación protegida. La seudonimización no equivale a anonimización y los datos seudonimizados siguen pudiendo ser datos personales.
- **706. Derechos de los titulares:** permitir recibir, verificar, tramitar y responder solicitudes de acceso, rectificación/actualización, eliminación, oposición, portabilidad y suspensión, según corresponda legalmente. Antes de eliminar, comprobar obligaciones de conservación; eliminar una cuenta no implica borrar automáticamente registros comerciales, tributarios o de auditoría.
- **707. Consentimiento y preferencias:** diferenciar tratamientos necesarios para prestar el servicio de los que requieren consentimiento u otra base jurídica; registrar finalidad, versión y fecha; permitir retirar consentimiento cuando corresponda. La aceptación de términos no equivale a consentir publicidad.
- **708. Privacidad desde el diseño:** incorporar minimización de datos, acceso limitado, protección en almacenamiento y transmisión, separación entre información pública y privada, exclusión de datos personales de logs y evaluación de riesgos desde el diseño de cada módulo.
- **709. Evaluaciones de impacto (EIPD):** evaluar tratamientos que puedan representar riesgos elevados para derechos y libertades; considerar datos, finalidades, accesos, consecuencias, medidas y alternativas. La obligatoriedad se determinará conforme a la normativa ecuatoriana.
- **710. Incidentes y brechas de datos personales:** detectar, contener, evaluar, documentar, corregir y notificar a autoridades y titulares cuando corresponda; incorporar los plazos legales aplicables sin esperar necesariamente al cierre de la investigación.

### Clasificación, identidades y autorización

- **711. Clasificación de información:** distinguir información pública, interna, confidencial y restringida para determinar acceso y protección. Ejemplos: publicaciones públicas; configuraciones internas; datos personales/pedidos privados; contraseñas, tokens y secretos. Las contraseñas se almacenan mediante hash seguro, nunca legibles.
- **712. Control de acceso RBAC:** definir roles y permisos diferenciados para administrador, vendedor y comprador; una cuenta puede tener más de un rol. El rol expresa responsabilidades, el permiso una acción y el alcance los recursos sobre los que puede actuar. En Laravel se contemplan Policies, Gates y middleware.
- **713. Permisos por establecimiento y sucursal:** delimitar propietario, administrador, encargado y personal autorizado por negocio/sucursal. Un encargado de Quito no accede a operaciones privadas de Guayaquil salvo autorización. Laravel valida permisos en servidor; ocultar controles en React no es suficiente.
- **714. Ciclo de vida de permisos:** permitir asignar, modificar, suspender, caducar y revocar permisos, conservando historial. La revocación debe afectar sesiones o credenciales cuando corresponda, no limitarse a retirar una fila de permisos.
- **715. Invitaciones y delegación:** invitar por correo, indicar establecimiento/sucursal y permisos, aceptar/rechazar, caducar o cancelar invitaciones y registrar quién invita. Si el invitado no tiene cuenta, podrá registrarse y verificarla antes de aceptar. La delegación no transfiere la propiedad.
- **716. Autenticación reforzada:** contemplar MFA, códigos adicionales, aplicaciones autenticadoras y reautenticación para operaciones sensibles, cambios de credenciales y administradores. La exigencia será proporcional al riesgo; obligatoriedad y métodos quedan por definir.
- **717. Sesiones y dispositivos:** identificar sesiones, fecha/hora y datos básicos de dispositivo/navegador; permitir cierre individual o global, expiración por inactividad, revocación ante cambios de seguridad y detección de accesos inusuales. Recopilar solo lo necesario.
- **718. Detección de actividad sospechosa:** vigilar intentos fallidos, accesos inusuales, cambios de credenciales, modificaciones repetidas de permisos, intentos de acceso ajeno, automatizaciones y operaciones que requieran revisión. Ubicación distinta o anomalía aislada no prueba un ataque; aplicar medidas proporcionales.
- **719. Protección contra bots:** detectar automatización abusiva, creación masiva de cuentas, spam, manipulación de estadísticas/clics y operaciones automatizadas perjudiciales; aplicar controles proporcionales y distinguir automatizaciones legítimas.
- **720. Rate limiting:** limitar solicitudes por cuenta, IP, sesión, endpoint u otros criterios pertinentes para frenar abuso, fuerza bruta y sobrecarga. Definir umbrales y excepciones por riesgo; evitar bloqueos indiscriminados de usuarios legítimos.

### Protección de aplicación e infraestructura

- **721. Protección DoS/DDoS:** contemplar detección y mitigación de tráfico anormal, límites, filtrado y protección de funciones críticas; evaluar capacidades del proveedor de infraestructura y planes de respuesta.
- **722. Firewall de aplicaciones web (WAF):** evaluar un WAF para filtrar solicitudes maliciosas y reglas de protección web; ajustar reglas, registrar eventos relevantes y evitar que falsos positivos bloqueen operaciones legítimas.
- **723. Protección contra inyecciones:** validar entradas y consultas en servidor, utilizar consultas parametrizadas y controles adecuados para impedir SQL injection y otras inyecciones; no confiar en validaciones del navegador.
- **724. Protección CSRF:** proteger operaciones autenticadas contra solicitudes falsificadas, usando mecanismos adecuados al tipo de sesión/API, validación de origen y tokens cuando correspondan.
- **725. Protección contra secuestro de sesión:** proteger identificadores de sesión, cookies y tokens; usar atributos y transporte seguros, renovar identificadores cuando corresponda, evitar exposición y permitir revocación.
- **726. Credenciales y secretos:** restringir acceso a contraseñas, tokens, claves API y secretos; no incorporarlos al código, repositorios, URLs, logs ni respuestas públicas. Administrar rotación, revocación y acceso según función.
- **727. Cifrado de información:** proteger información durante transmisión y, según sensibilidad y riesgo, almacenamiento y respaldos; administrar claves de forma separada y restringida. Definir alcance y tecnologías durante diseño técnico.
- **728. Certificados digitales y comunicaciones seguras:** utilizar HTTPS/TLS, supervisar vigencia y renovación de certificados y proteger la comunicación navegador-servidor y entre componentes. SSL es denominación histórica; el protocolo a contemplar es TLS.
- **729. Vulnerabilidades y actualizaciones — aprobado conceptualmente:** identificar vulnerabilidades en aplicación, framework, PHP, sistema operativo, kernel y servicios; priorizar, probar y aplicar parches, verificar correcciones y documentar. El PDF contiene una confirmación explícita posterior de aprobación conceptual.
- **730. Dependencias y componentes de terceros:** inventariar dependencias, versiones y procedencia; revisar vulnerabilidades, mantenimiento, licencias y compatibilidad; actualizar con pruebas y conservar trazabilidad.

### Pendientes transversales

Definir clasificación y catálogo de datos, bases jurídicas y finalidades, conservación, métodos y obligatoriedad de MFA, tiempos de sesión, umbrales de rate limiting, reglas WAF, herramientas, responsables, criterios de aceptación y procedimientos de respuesta. Validar las obligaciones legales con asesoría competente en Ecuador. Estos requisitos no equivalen a una implementación ni a un dictamen legal.


## Consolidación de seguridad — puntos 1764–1794, 1796 y 1799 (2026-12-26)

Los siguientes requisitos fueron aprobados conceptualmente por el usuario. No representan controles implementados, certificación ni compromiso automático de MVP.

### Incidentes, vulnerabilidades y accesos

- **1764. Gestión de incidentes de seguridad informática:** establecer un ciclo de detección, clasificación, contención, investigación y preservación de evidencias, recuperación, notificación cuando corresponda y prevención de recurrencias. Diferenciar incidentes operativos, de seguridad y de privacidad. Responsables, niveles, tiempos y protocolos detallados permanecen pendientes. La IA asiste; las decisiones críticas corresponden a personas autorizadas.
- **1765. Gestión de vulnerabilidades y exposición tecnológica:** inventariar activos, detectar y evaluar vulnerabilidades, priorizar por riesgo, remediar, verificar y dar seguimiento. Un agente especializado podrá auditar con lectura por defecto; no modificará producción ni aprobará sus propias correcciones.
- **1766. Gestión de accesos privilegiados y cuentas administrativas:** aplicar MFA, mínimo privilegio, acceso temporal, trazabilidad, revocación y recuperación segura. Mantener separadas las cuentas administrativas; los agentes tendrán identidades y permisos propios y no heredarán privilegios del usuario.
- **1767. Seguridad de la cadena de suministro de software:** controlar procedencia, versiones e integridad de paquetes; mantener SBOM, evaluar proveedores y actualizaciones, y disponer de alternativas y planes de sustitución.
- **1768. Protección contra DoS/DDoS:** contemplar protección perimetral y CDN cuando proceda, límites de solicitudes y recursos, colas, monitoreo, modo degradado y recuperación.
- **1769. Protección contra automatización maliciosa y bots:** detectar patrones de abuso, aplicar límites por operación, verificación adaptativa y protección de inventario, conservar evidencias y aplicar restricciones progresivas. Diferenciar automatización legítima de abuso y permitir APIs autorizadas. Las sanciones importantes podrán ser revisadas por personas.
- **1770. Protección contra ataques a APIs:** exigir autenticación y autorización por recurso, validación en backend, contratos, límites, versionado y trazabilidad. Laravel valida cada operación; ocultar botones en React no constituye una medida de seguridad.
- **1771. Protección de datos en tránsito y reposo:** usar HTTPS/TLS y cifrado de almacenamiento y respaldos según sensibilidad; proteger claves, aplicar hash seguro a contraseñas, restringir accesos, minimizar datos y gestionar rotación y eliminación. Clasificar información como pública, interna, confidencial o altamente sensible.
- **1772. Gestión de secretos, claves y credenciales:** usar un gestor seguro cuando corresponda; separar DEV/TEST/PROD; aplicar rotación, mínimo acceso, detección de filtraciones, revocación y auditoría. La IA no tendrá acceso directo e irrestricto al almacén de secretos; el backend entregará capacidades autorizadas.
- **1773. Seguridad de sesiones y tokens:** contemplar cookies HttpOnly, Secure y SameSite cuando aplique, expiración, renovación, revocación, protección CSRF y detección de anomalías. El usuario podrá consultar dispositivos/sesiones y cerrar una o todas.
- **1774. Protección contra ingeniería social y phishing:** autenticar correo con SPF/DKIM/DMARC, usar enlaces y comunicaciones oficiales, emitir alertas, educar, verificar solicitudes de soporte y permitir reportes. ROSLYNDER nunca solicitará contraseñas ni códigos mediante soporte, correo o agentes IA.
- **1775. Seguridad de correo y comunicaciones transaccionales:** autenticar el dominio, seleccionar proveedor confiable, proteger plantillas y enlaces, limitar envíos, registrar entregas y separar comunicaciones transaccionales de publicidad, minimizando datos.
- **1776. Protección de infraestructura y servidores:** aplicar hardening, actualizaciones, firewall, SSH seguro, separación de entornos, aislamiento de servicios, monitoreo y respaldos probados. Los servicios utilizarán cuentas y permisos diferenciados.
- **1777. Seguridad de base de datos:** separar usuarios y privilegios, usar consultas parametrizadas, restringir acceso de red, cifrar y auditar, proteger integridad, respaldos y migraciones. Laravel será intermediario; React, móvil y agentes IA no conectarán directamente a la base de datos. Inventario conserva autoridad sobre existencias.
- **1778. Protección contra pérdida, corrupción y alteración:** usar transacciones SQL, controles de integridad, historial, conciliación, idempotencia, recuperación puntual, detección de anomalías y aprobación para ajustes críticos. Las correcciones serán trazables y no sobrescribirán silenciosamente el historial.
- **1779. Seguridad de archivos y multimedia:** validar formato real y tamaño, analizar malware, procesar en aislamiento, almacenar fuera del webroot, controlar accesos, usar URLs temporales y auditar. Evaluar almacenamiento de objetos compatible con S3; un archivo no es confiable por proceder de una cuenta autenticada.
- **1780. Seguridad de entornos de desarrollo, pruebas y producción:** separar datos, secretos y accesos; utilizar datos ficticios en pruebas; controlar despliegues y prohibir experimentación ordinaria en producción. Las intervenciones excepcionales requieren autorización.
- **1781. Seguridad del desarrollo y revisión de código:** aplicar revisión de código, ramas protegidas, análisis estático, revisión de dependencias, detección de secretos, pruebas y trazabilidad. Los agentes podrán analizar y proponer; los cambios sensibles requieren aprobación humana. Separar propuesto, revisado, aprobado y publicado.
- **1782. Seguridad de integraciones y servicios externos:** evaluar proveedores, usar adaptadores, permisos mínimos, validación de respuestas, TLS, cuotas, monitoreo, revocación y sustitución. ROSLYNDER conserva autoridad sobre usuarios, pedidos, inventario y reglas comerciales.
- **1783. Seguridad de aplicaciones móviles y dispositivos:** proteger localmente tokens, usar TLS, permitir revocación de sesiones, verificar integridad de la aplicación, mantener actualizaciones y notificaciones. Laravel validará identidad y permisos en cada operación sensible, independientemente del dispositivo.
- **1784. Seguridad de operaciones administrativas y cambios críticos:** exigir autorización reforzada, reautenticación, doble aprobación cuando el impacto lo justifique, auditoría, justificación, confirmación y reversibilidad. Distinguir operaciones ordinarias, elevadas y críticas.
- **1785. Seguridad de operaciones financieras y comerciales:** realizar cálculos en backend; conservar historial económico; aplicar idempotencia, autorización reforzada, conciliación, separación de funciones, integridad y auditoría. Corregir mediante reversión o ajuste trazable, no alterando registros originales.
- **1786. Seguridad de IA y agentes autónomos:** asignar identidad propia, mínimo privilegio, validación backend, límites de autonomía y consumo, aprobación humana, aislamiento, supervisión, interrupción y revocación, además de evaluación continua. Ningún agente podrá modificar por sí mismo permisos, políticas, auditoría o supervisión.
- **1787. Protección contra filtraciones entre usuarios y organizaciones:** aislar datos por usuario, organización y perfil; autorizar por recurso; separar contexto IA y búsqueda; probar aislamiento, auditar y minimizar. La existencia de datos no implica permiso. Los perfiles comerciales tendrán alcance delimitado.
- **1788. Protección de privacidad en monitoreo y auditoría:** aplicar minimización, seudonimización y enmascaramiento; restringir acceso y retención; separar registros; auditar consultas y proteger evidencias. No guardar automáticamente conversaciones completas, contraseñas ni tokens.
- **1789. Pentesting y auditorías independientes:** realizar pruebas automatizadas y manuales autorizadas, además de auditorías independientes en hitos relevantes. Clasificar hallazgos, corregir y repetir pruebas antes del lanzamiento público. Cubrir autenticación, autorización, APIs, base de datos, infraestructura, aplicaciones, IA e integraciones.
- **1790. Certificados digitales y confianza criptográfica:** mantener inventario, renovación y revocación; proteger claves privadas; utilizar algoritmos seguros y automatización controlada; monitorear vencimientos y separar funciones. Las claves privadas nunca se almacenarán en Git ni Notion.
- **1791. Seguridad de actualizaciones y distribución de software:** identificar versiones, verificar integridad y firma de entregas, revisar y desplegar de forma controlada, permitir rollback y registrar cada publicación. Vincular versión, código, cambios, pruebas, aprobación, artefacto y hash.
- **1792. Seguridad y privacidad de proveedores tecnológicos:** evaluar contratos, datos tratados, ubicación, subproveedores, incidentes, continuidad, revisiones y salida segura. Compartir solo datos necesarios y evaluar LOPDP y transferencias internacionales.
- **1793. Configuración segura y prevención de errores humanos:** mantener una línea base segura, revisar cambios, centralizar configuración, detectar desviaciones, limitar permisos y conservar historial. Aplicar a servidores, Laravel, base de datos, APIs, almacenamiento y agentes.
- **1794. Seguridad de redes y comunicaciones internas:** segmentar redes, usar firewall y TLS, autenticar servicios, aplicar mínimo acceso, monitorear DNS y probar aislamiento. Bases de datos, colas y servicios internos no estarán expuestos directamente a Internet; accesos técnicos utilizarán canales autenticados.

### Dispositivos y formación

- **1796. Gestión de la seguridad en dispositivos y equipos de trabajo:** establecer requisitos mínimos para equipos de desarrollo y administración: inventario, cifrado de disco, actualizaciones, protección antimalware, bloqueo automático, MFA, separación de perfiles cuando sea viable y revocación ante pérdida o compromiso. Evitar copias innecesarias de información sensible en dispositivos personales. Un dispositivo previamente utilizado no se considera confiable de forma permanente.
- **1799. Gestión de la formación y concienciación en seguridad:** establecer formación progresiva para desarrollo, administración, privacidad, ingeniería social, respuesta a incidentes y uso seguro de IA/agentes. Incluir formación inicial antes de accesos sensibles, actualización ante cambios o amenazas, simulaciones controladas, registro y evaluación. Los agentes deberán superar evaluaciones antes de recibir nuevas capacidades o permisos.

### Pendientes transversales

Quedan por definir herramientas, proveedores, responsables, umbrales, periodicidades, plazos, criterios de aceptación, procedimientos y presupuestos. Los requisitos se consideran aprobados conceptualmente, no implementados ni automáticamente incluidos en el MVP. Las obligaciones legales y transferencias de datos se validarán conforme a la normativa aplicable en Ecuador, incluida la LOPDP.

**Fuente:** conversación de análisis funcional ROSLYNDER y aprobaciones explícitas del usuario, 2026-12-26.
