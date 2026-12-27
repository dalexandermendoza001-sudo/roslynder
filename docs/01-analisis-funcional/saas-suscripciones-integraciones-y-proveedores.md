# SaaS, suscripciones, costos, integraciones y proveedores externos

## Estado y alcance

- **Fase:** análisis funcional.
- **Estado:** decisiones aprobadas progresivamente por el usuario; especificación transversal en desarrollo.
- **Fecha de consolidación:** 2026-12-14.
- **Fuente:** conversaciones de análisis funcional de ROSLYNDER, puntos de decisión 1–162 y 197–203.
- **Alcance:** registra reglas de negocio, responsabilidades, controles y criterios operativos. No define todavía tablas, relaciones físicas, contratos de API, proveedor concreto, precios finales ni implementación.
- **Criterio:** una propuesta aprobada se registra como decisión; las cantidades, umbrales, plazos o mecanismos expresamente aplazados siguen pendientes.

Este documento complementa 04 — Perfil comercial. La suscripción se vincula al perfil comercial, mientras que la cuenta de usuario y el perfil comercial siguen siendo entidades independientes.

## 1. Suscripciones y planes SaaS

### 1.1 Titularidad y contratación

1. Cada perfil comercial mantiene su propia suscripción y plan, independientemente de los demás perfiles administrados por una misma cuenta.
2. El titular del perfil controla la suscripción, salvo delegación expresa.
3. Se distinguen permisos de consulta y de modificación.
4. Transferir la titularidad del perfil no cancela automáticamente la suscripción.
5. ROSLYNDER contempla un plan gratuito y planes de pago.
6. La contratación, deuda, historial y estado de suscripción se mantienen separados por perfil, aunque exista una vista centralizada de pagos para facilitar la gestión.
7. Una misma tarjeta o medio de pago puede utilizarse en varios perfiles únicamente si cada perfil autoriza expresamente su uso. La autorización queda registrada y puede revocarse.
8. Retirar un medio de pago no cancela por sí solo la suscripción.
9. El titular del perfil y el pagador pueden ser personas distintas.
10. El pagador tiene facultades financieras, no administrativas sobre el negocio, salvo que reciba permisos adicionales. Puede consultar importes, pagar o renovar, ver comprobantes e historial y gestionar medios de pago autorizados.
11. El destinatario del comprobante puede ser distinto del titular y del pagador.
12. Cada perfil puede tener datos de facturación propios o reutilizar datos compartidos de una empresa con autorización.

### 1.2 Ciclo de vida del plan

1. La mejora de plan (upgrade) se aplica inmediatamente.
2. La reducción de plan (downgrade) se programa para la siguiente renovación.
3. Un pago fallido dispone de un período de gracia de siete días calendario.
4. Se permiten renovaciones manuales o automáticas previamente autorizadas.
5. Se pueden realizar reintentos de cobro. Si termina el período de gracia sin pago confirmado, el perfil regresa al plan gratuito.
6. Los datos del negocio se conservan al vencer o cambiar el plan.
7. El período de suscripción pagada comienza cuando ROSLYNDER confirma el pago.
8. Un pago pendiente no activa el plan; la contratación permanece pendiente.
9. El hecho de que el usuario haya enviado un pago no equivale a confirmación. Debe verificarse con el proveedor.
10. La cancelación de una suscripción detiene la renovación futura, pero no elimina inmediatamente los beneficios ya pagados ni implica un reembolso automático. El plan continúa hasta el fin del período pagado y luego pasa al gratuito.
11. El titular puede reactivar la renovación antes del vencimiento sin un cobro inmediato; conserva el identificador de suscripción y la fecha de renovación. Si la suscripción ya venció y pasó al plan gratuito, se requiere una nueva contratación.
12. Un upgrade antes del vencimiento aplica de inmediato y contempla un cobro proporcional por el tiempo restante; conserva la fecha habitual de renovación. El ejemplo conceptual aprobado fue pasar de USD 20 a USD 40 con 15 de 30 días restantes y cobrar USD 10 de diferencia.
13. El cálculo exacto de prorrateo —días, redondeos, impuestos y reglas de la pasarela— queda pendiente de definición.

### 1.3 Límites y cambios de plan

1. Los límites se definen por funcionalidad y por perfil comercial.
2. Las publicaciones activas comparten un límite por perfil. Una publicación cuenta una sola vez aunque se relacione con varias sucursales o zonas.
3. Publicaciones pausadas, archivadas o finalizadas no consumen espacio activo. Reactivar exige espacio disponible.
4. Productos, promociones y novedades comparten el límite de publicaciones activas.
5. Las campañas patrocinadas son independientes del límite de publicaciones y tienen presupuesto publicitario separado.
6. Cada perfil puede contratar un plan diferente.
7. Si un downgrade deja más publicaciones activas que el nuevo límite, se conservan todas y el titular elige cuáles siguen activas; las excedentes se pausan. Si no elige, se conservan automáticamente las más antiguas; el identificador desempata.
8. Al regresar al plan gratuito por vencimiento, se conserva el contenido, pero solo el número permitido de publicaciones permanece visible y activo. El resto se pausa según selección del titular o antigüedad.
9. Si el plan limita sucursales, se conservan sus datos; el titular elige cuáles quedan habilitadas. Las excedentes quedan inactivas por límite. Si no elige, se conservan las más antiguas.
10. Si el plan limita colaboradores, se conservan las cuentas, relaciones e historial. Los colaboradores excedentes se suspenden únicamente para ese perfil; sus cuentas personales continúan funcionando. Al ampliar el plan pueden habilitarse de nuevo sin reinvitación.
11. Las operaciones iniciadas por colaboradores suspendidos no se cancelan automáticamente. Otro usuario autorizado puede continuarlas; se conserva quién inició y quién finalizó. El colaborador suspendido pierde la capacidad de realizar cambios.
12. Las funciones exclusivas de planes superiores quedan inaccesibles cuando el perfil baja de plan, pero sus datos, configuraciones e históricos se conservan según las políticas aplicables. Al subir de plan se recupera el acceso.
13. Las promociones que dejan de estar incluidas se desactivan al entrar en vigor el downgrade; sus datos, historial y estadísticas se conservan.
14. Las campañas patrocinadas no se cancelan automáticamente por un downgrade. Si dependen de una función no incluida, se notifica al titular. No se generan nuevos cobros sin autorización.

### 1.4 Campañas y saldo publicitario

1. Al agotarse el presupuesto, la campaña se pausa automáticamente; no genera gastos adicionales, conserva estadísticas y notifica al titular.
2. Aumentar el presupuesto de una campaña activa no crea otra campaña. Se registra el valor anterior y el nuevo; el nuevo límite se aplica después de confirmar la autorización. Se cobra el consumo real, no el presupuesto completo por adelantado.
3. Reducir el presupuesto no puede dejarlo por debajo del gasto consumido. Si el gasto ya alcanzó el límite, la campaña se pausa. Se conserva el historial.
4. Al cancelar una campaña, deja de mostrarse y se detienen los gastos. Se calcula el consumo real; el saldo no utilizado queda como saldo publicitario del perfil. Cancelar no equivale a reembolso automático.
5. El titular puede solicitar el reembolso del saldo publicitario no utilizado. ROSLYNDER revisa la solicitud y aplica las condiciones correspondientes; se prioriza el medio de pago original. No se reembolsa lo ya consumido.
6. Mientras un reembolso publicitario está pendiente, el importe solicitado queda retenido y no puede reutilizarse; el saldo restante sí sigue disponible. Si se rechaza, el importe vuelve a estar disponible.
7. Estados de reembolso publicitario: aprobado (ROSLYNDER autorizó), en proceso (el proveedor procesa), completado (el proveedor confirmó la devolución) y rechazado (el proveedor no pudo completarla y ROSLYNDER revisa el caso).
8. Si el proveedor confirma una devolución pero el dinero no llega, se abre una incidencia, se consulta al proveedor y no se inicia un segundo reembolso mientras se investiga. Se conserva la referencia original.
9. El titular consulta todos los movimientos financieros de campaña. El responsable financiero autorizado consulta presupuestos, gastos, saldos y reembolsos. Los colaboradores operativos solo acceden a lo permitido por sus permisos.
10. El titular puede crear, modificar y autorizar campañas. El responsable financiero puede autorizar presupuestos si tiene permiso. El colaborador operativo puede preparar campañas y dejarlas pendientes; nadie compromete dinero sin autorización financiera.
11. Flujo de autorización: preparación, pendiente de autorización, notificación al responsable financiero, aprobación o rechazo. El rechazo registra motivo y permite corregir. La aprobación autoriza la activación, pero no publica por sí misma la campaña: antes se verifican presupuesto y condiciones.
12. Si el responsable financiero no responde, la solicitud permanece pendiente; se envían recordatorios, no se activa ni se genera gasto. El titular puede autorizar y se registra el historial de notificaciones.
13. Si el responsable financiero deja el negocio, el titular revoca sus permisos y designa otro. Las solicitudes pendientes pasan al nuevo responsable; el anterior pierde acceso financiero inmediatamente y se conserva el historial de sus acciones.

### 1.5 Reembolsos y trazabilidad financiera

1. Se contemplan reembolsos totales y parciales.
2. Cada reembolso conserva identificador, transacción original, importe, motivo, fecha, responsable, estado y referencia del proveedor.
3. Solicitar un reembolso no significa que se haya devuelto el dinero; debe esperarse la confirmación del proveedor.
4. El reembolso requiere revisión y autorización de ROSLYNDER conforme a políticas. El titular puede solicitarlo; un responsable financiero puede tramitarlo si tiene permiso; la administración de ROSLYNDER autoriza según las políticas. Un pagador solo solicita si está autorizado y no aprueba su propia devolución.
5. Se mantienen identificadores únicos e inmutables separados para contratación, suscripción y transacción. Una suscripción puede tener muchas transacciones y se conserva la referencia del proveedor de pagos.
6. Las notificaciones repetidas del proveedor deben procesarse de forma idempotente: no duplicar pagos, reembolsos, activaciones ni confirmaciones.

## 2. Suspensión, cierre y protección de perfiles comerciales

1. La titularidad del perfil, la cuenta personal y la suscripción son conceptos separados.
2. Si el titular no está disponible, un segundo responsable con permisos administrativos previamente autorizados puede mantener operaciones dentro de su alcance, pero no adquiere titularidad.
3. Ante fallecimiento o incapacidad definitiva, un representante puede solicitar transferencia y aportar documentación; ROSLYNDER verifica. No se pierden contenido, suscripciones ni historial durante la revisión.
4. Si existen varios herederos o representantes en disputa, no se transfiere la titularidad mientras exista un conflicto documentado. Las operaciones esenciales pueden continuar temporalmente; se bloquean cambios sensibles de titularidad y control financiero hasta acreditar autoridad legal. ROSLYNDER no determina quién es propietario.
5. El cierre definitivo de un perfil exige solicitud y verificación del titular, desactivación de publicaciones, detención de campañas, revisión de pedidos, reservas y obligaciones, conservación de registros exigibles y cancelación de renovaciones sin borrar deudas. No elimina la cuenta personal.
6. La suspensión temporal es un estado comercial independiente de la suscripción: publicaciones dejan de ser visibles, campañas se pausan, datos y configuraciones se conservan y la fecha estimada de regreso puede modificarse.
7. Durante una suspensión, la suscripción puede mantenerse activa y pagarse para conservar beneficios, o puede cancelarse su renovación y mantenerse el plan hasta el fin del período pagado, pasando luego al gratuito. No se detienen cobros sin autorización.
8. La reactivación requiere solicitud del titular y revisión de cuenta/perfil, suscripción, límites de publicaciones y sucursales. Los colaboradores recuperan permisos anteriores solo si siguen autorizados. Las campañas no se reactivan automáticamente y requieren autorización.
9. Las deudas de suscripción, publicidad, reembolsos pendientes y pedidos pendientes se gestionan por separado. Suspender o reactivar no elimina obligaciones.
10. La eliminación definitiva del perfil requiere verificar titularidad, revisar operaciones y obligaciones, detener publicaciones y campañas, cancelar renovaciones y conservar registros legalmente exigidos; los datos no necesarios podrán eliminarse o anonimizarse conforme a la política aplicable.
11. Una cuenta personal con perfiles propios no se elimina inmediatamente: primero debe transferir o cerrar esos perfiles, resolver obligaciones y verificar las transferencias. La cuenta personal y los perfiles comerciales son entidades independientes.
12. Si una cuenta administra perfiles de terceros, esos perfiles pueden continuar activos. Se transfiere la administración a usuarios autorizados, se revocan los permisos de la cuenta que se elimina y se conserva el historial; la titularidad original no cambia automáticamente.

## 3. Seguridad, continuidad y operación de la plataforma

### 3.1 Incidentes, reclamaciones y continuidad

1. Ante robo o compromiso de cuenta, el usuario puede reportarlo; ROSLYNDER protege el acceso y los perfiles asociados, suspende temporalmente operaciones sensibles, verifica identidad y recupera acceso sin cancelar automáticamente las suscripciones.
2. La actividad sospechosa puede activar verificación adicional y retención temporal de operaciones de alto riesgo. Un cambio de dispositivo o ubicación por sí solo no implica bloqueo.
3. Si una operación sospechosa ya se ejecutó, se conserva evidencia, se notifica al titular, se investiga quién/cuándo/origen y se revierten cambios no autorizados cuando sea verificable, preservando el historial.
4. Los reclamos por operaciones no autorizadas reciben ID único y reúnen operación, evidencias de acceso, permisos, autorizaciones y transacciones. Se revisan por seguridad, se comunica la resolución y se permite seguimiento.
5. Una apelación requiere segunda revisión por una persona responsable distinta, con justificación e historial.
6. Los casos sin resolución interna permanecen abiertos mientras haya investigación pendiente; se informan limitaciones, se conserva evidencia y se coopera con autoridades ante requerimiento válido.
7. Las reclamaciones se clasifican por prioridad crítica, alta o normal. Se registran recepción, objetivo de respuesta, responsable, estado y comunicaciones; los tiempos exactos quedan pendientes.
8. El incumplimiento del tiempo objetivo genera alertas y escalamiento; los casos críticos se escalan a seguridad.
9. Las reclamaciones repetidas se vinculan a un caso principal para evitar duplicación y facilitar seguimiento.
10. Una falla general que afecta a varios negocios recibe un ID de incidente general; las reclamaciones individuales se vinculan, se notifica a afectados y se publican actualizaciones.
11. Los incidentes técnicos se clasifican por impacto: nivel 1 crítico (pagos, seguridad u operación general), nivel 2 alto (pedidos, inventario o publicaciones), nivel 3 moderado (funciones secundarias con alternativa) y nivel 4 bajo (visual o sin interrupción).
12. Las copias de seguridad son periódicas, cifradas, independientes del servidor principal y sujetas a pruebas de restauración. Se contemplan copias completas diarias, incrementales frecuentes y copias previas a cambios importantes; intervalos exactos pendientes.
13. La restauración identifica datos afectados, selecciona copia confiable, usa un entorno controlado, verifica integridad y concilia operaciones posteriores para evitar pérdida o duplicación de pedidos, pagos, inventario, publicaciones y usuarios.
14. La continuidad contempla servidor alternativo, detección de caída, activación controlada, verificación de integridad, prevención de doble procesamiento y retorno coordinado al servidor principal.
15. Si falla también el servidor alternativo, se contempla un tercer nivel en infraestructura distinta, con prioridad para acceso, pedidos, pagos y administración; las funciones no esenciales pueden deshabilitarse temporalmente.
16. El mantenimiento programado se anuncia anticipadamente, se realiza preferentemente en baja actividad, con copia previa, pruebas y verificación posterior. El mantenimiento urgente puede ejecutarse sin aviso previo ante vulnerabilidad o falla grave, notificando cuando sea posible.
17. Durante mantenimiento, se permite finalizar operaciones seguras cuando sea viable; se impiden nuevas operaciones cuando sea necesario, se conserva el estado interrumpido y se retoma sin duplicar. Los pagos se verifican con el proveedor antes de volver a confirmarlos.
18. Si una actualización causa una falla, se revierte a una versión estable, preservando datos y operaciones posteriores; se corrige en entorno controlado y se publica tras pruebas.
19. Desarrollo, pruebas y producción son entornos independientes. No se actualiza producción sin pruebas; cambios importantes requieren autorización, versionado y capacidad de reversión.
20. La publicación en producción requiere preparación por desarrollo, revisión/autorización técnica y, en cambios críticos o excepcionales, autorización administrativa. Se registra quién preparó, revisó, autorizó y publicó.
21. El logging central registra ID de incidente, fecha/hora, función, gravedad, usuario o proceso sin datos sensibles, descripción técnica, estado y responsable. Los errores críticos generan alertas.
22. Los logs se almacenan separados, cifrados, protegidos contra alteración y borrado, con copias independientes, detección de cambios y auditoría de consultas/exportaciones. Acceso según mínimo privilegio; tiempos de conservación por categoría quedan pendientes.
23. El monitoreo cubre disponibilidad, velocidad, base de datos, servidores, operaciones comerciales y pagos. Las alertas se clasifican por gravedad y se agrupan para evitar ruido.
24. Los KPI de calidad incluyen disponibilidad, rendimiento, confiabilidad, recuperación, atención, experiencia y operaciones exitosas; las metas numéricas quedan pendientes.
25. El dashboard administrativo ofrece estado, gráficos, comparaciones de períodos, incidentes, rendimiento y exportación, con permisos diferenciados para personal técnico y administración.
26. Métricas críticas se actualizan en tiempo real o casi real; recursos, rendimiento y actividad se actualizan periódicamente y conservan históricos diarios, semanales y mensuales.

### 3.2 Escalabilidad, costos y seguridad

1. La escalabilidad podrá incorporar crecimiento vertical u horizontal, optimización de base de datos, almacenamiento especializado, CDN, balanceador de carga y monitoreo progresivo.
2. El control de costos cloud registra gasto por servicio, consumo, presupuestos, alertas, infraestructura infrautilizada, comparación de proveedores y costo por usuario, perfil y actividad.
3. Ante capacidad insuficiente, se detecta saturación, se identifica la causa, se optimiza o amplía, se prueba y se incorpora progresivamente, verificando operaciones y costos.
4. Se contemplan pruebas de carga, estrés, concurrencia, resistencia, recuperación y simulaciones comerciales sin dinero real.
5. La protección DDoS utiliza servicios especializados, limitación de solicitudes, detección de tráfico anormal, filtrado perimetral y CDN, preservando funciones esenciales.
6. La protección de cuentas incluye límites de intentos, MFA, detección de actividad sospechosa, protección contra bots, alertas, administración de sesiones y revocación de dispositivos.
7. MFA puede usar correo, aplicación autenticadora TOTP, llaves de seguridad y códigos de recuperación. Se contempla como opcional para compradores, recomendada para vendedores y obligatoria para administradores y operaciones sensibles.
8. Si se pierden todos los métodos MFA, se aplica verificación alternativa de identidad, revisión de riesgo/titularidad, revocación de métodos anteriores, registro y notificación.
9. Cambiar correo o teléfono exige verificar identidad con el método vigente, confirmar el nuevo contacto, notificar al contacto anterior y al nuevo y conservar historial; ante riesgo puede aplicarse espera o verificación reforzada.
10. Privacy by Design: minimización de datos, cifrado, acceso restringido, separación de datos personales/comerciales/financieros, consentimiento cuando corresponda, derechos de las personas y auditoría, considerando la LOPDP de Ecuador.
11. Ante filtración de datos: detectar, contener, evaluar, investigar, notificar a afectados y autoridades según plazos legales, corregir, recuperar y documentar. Se designa un responsable coordinador.
12. El control de acceso RBAC se organiza por rol, responsabilidad, perfil, sucursal y función, con mínimo privilegio y auditoría.
13. La sección de privacidad permite consultar, actualizar, rectificar, gestionar consentimientos, retirar consentimientos, exportar y solicitar eliminación o anonimización, con verificación cuando haya pedidos, finanzas u obligaciones legales.
14. La eliminación de datos clasifica lo eliminable y lo sujeto a conservación legal; registra ID, verificación, justificación, comunicación y resultado.
15. La confidencialidad comercial impide que un negocio vea inventario, costos, ventas internas o estadísticas privadas de otro. Los datos agregados para reportes deben anonimizarse; el acceso administrativo queda auditado.
16. La seguridad de aplicaciones contempla validación de datos, prevención de inyección SQL, XSS y CSRF, autorización en servidor, seguridad de API, revisión de dependencias y controles previos a producción.
17. Las contraseñas nunca se almacenan en texto plano; se utiliza un algoritmo especializado de hash, preferentemente Argon2id, con sal individual. No se incluyen en logs; se aplican límites de acceso, recuperación segura e invalidación de sesiones cuando corresponda.
18. Las comunicaciones usan HTTPS/TLS; se protegen conexiones entre React, Laravel, MySQL y servicios, se autentican servicios, se protegen tokens y se renuevan certificados. React se comunica con Laravel mediante API y no consulta MySQL directamente.
19. Los secretos de integraciones se guardan en un gestor de secretos o mecanismo seguro del backend, nunca en React ni en código público. Los permisos son limitados, las credenciales se rotan/revocan y los logs no exponen datos sensibles.

## 4. Gestión de proveedores e integraciones externas

### 4.1 Autenticidad, fallos y desacoplamiento

1. La identidad de servicios externos se verifica según el caso mediante API Keys, OAuth 2.0, firmas digitales, webhooks firmados, certificados TLS y permisos específicos.
2. Las notificaciones de pago no se consideran auténticas solo por haber llegado: se valida su origen e integridad y se comprueba la transacción antes de activar una suscripción o confirmar un pedido.
3. Si un proveedor deja de responder, ROSLYNDER detecta y registra el incidente, evita reintentos descontrolados, mantiene operaciones pendientes en estado seguro, informa al usuario, reintenta cuando corresponda y verifica el resultado antes de confirmar.
4. Se contempla Circuit Breaker: ante fallos repetidos, se detienen temporalmente las solicitudes al servicio para evitar propagar la falla.
5. Las integraciones se desacoplan del proveedor concreto mediante adaptadores. ROSLYNDER conserva referencias propias de pagos y transacciones, evalúa alternativas y migra mediante pruebas controladas.
6. Un cambio de proveedor no debe duplicar cobros, pagos ni confirmaciones.

### 4.2 Costos, aumentos y salida de proveedor

1. Se registra consumo por proveedor y, cuando sea posible, por perfil comercial o servicio: correos, almacenamiento, transferencia, consultas y transacciones.
2. Se establecen presupuestos y límites de gasto, alertas, detección de consumos anormales, comparación de proveedores y costo por usuario/perfil/actividad.
3. Los aumentos de tarifas se registran con fecha de vigencia, se comparan con las anteriores y se evalúa su impacto en costos, planes y rentabilidad. No producen automáticamente un aumento del precio de los planes contratados.
4. Si un proveedor anuncia cierre o discontinuidad, se identifican servicios y datos afectados, se elige alternativa, se prepara migración, se verifica integridad y disponibilidad, se prueba el nuevo servicio y se conserva una copia recuperable antes de eliminar datos anteriores.
5. Se controlan versiones de API: se registra versión, cambios, fecha de fin de soporte y pruebas. No se actualiza automáticamente producción; se prueba compatibilidad y se mantiene reversión a versión estable.

### 4.3 Datos, permisos y privacidad

1. Los datos recibidos se validan por formato, autenticidad e integridad; se conserva origen, fecha y operación relacionada; se almacena solo lo necesario y no se exponen datos sensibles en logs o respuestas públicas.
2. Cada proveedor recibe mínimo privilegio, credenciales independientes y acceso limitado a la función contratada. No se comparten credenciales administrativas; los permisos se revisan, registran y revocan cuando corresponda.
3. Se informa a los usuarios qué servicios externos intervienen, con qué finalidad y qué datos se comparten. Se solicita consentimiento cuando sea legalmente necesario, se diferencia lo indispensable de lo opcional y se registra y permite retirar el consentimiento cuando corresponda.
4. Al finalizar una integración se revocan credenciales y permisos, se identifica qué datos conserva el proveedor, se solicita devolución o eliminación cuando proceda, se verifica el respaldo propio y se conserva lo exigido legalmente. Se documenta el cierre y se comprueba que ya no exista acceso.
5. La propiedad y el control de datos y decisiones comerciales/financieras permanecen en ROSLYNDER. El proveedor ejecuta solo funciones contratadas y no obtiene autoridad general sobre la plataforma.

### 4.4 Evaluación y gobierno de proveedores

1. Antes de contratar, se evalúan seguridad, disponibilidad, reputación, cumplimiento legal, soporte, continuidad, costos y facilidad de sustitución. Se clasifica el riesgo como bajo, medio, alto o crítico.
2. La supervisión es continua: disponibilidad real, tiempos de respuesta, errores, seguridad, cambios de privacidad, costos, incidentes, reclamaciones y reevaluación de riesgo.
3. Se mantiene un registro central de proveedores con identificación, contactos, servicios, integraciones, contratos, costos, consumo, permisos (sin revelar secretos), evaluaciones, rendimiento, incidentes, versiones de API, cambios y estado de relación.
4. Ningún proveedor recibe control administrativo general. ROSLYNDER conserva credenciales, autorizaciones, capacidad de revocar accesos y posibilidad de recuperar o migrar datos.
5. Los cambios importantes en integraciones requieren solicitud registrada, análisis de impacto y riesgos, plan, pruebas en entorno separado, autorización, despliegue controlado, verificación, reversión y documentación.
6. Las integraciones se clasifican por criticidad: crítica (pagos, autenticación y funciones indispensables), alta (almacenamiento y procesos esenciales), media (correo, notificaciones y análisis) y baja (herramientas complementarias). La clasificación determina supervisión, respaldo, tolerancia a interrupciones y prioridad de recuperación.
7. Cada integración tendrá objetivos RTO (tiempo objetivo de recuperación) y RPO (pérdida máxima de datos tolerable, medida en tiempo). Los valores concretos se definirán según criticidad, costos y necesidades reales.
8. Los planes de contingencia se prueban periódicamente en entornos controlados: caída de pagos o almacenamiento, proveedor alternativo, integridad, no duplicación y tiempos de recuperación.
9. Cada prueba conserva ID, servicio, fecha, responsable, escenario, resultado esperado y obtenido, tiempo real, datos afectados/recuperados, problemas, acciones correctivas y próxima prueba.
10. La sustitución de un proveedor puede iniciarse por fallos recurrentes, problemas de seguridad, costos desproporcionados, soporte deficiente, condiciones contractuales desfavorables, límites de crecimiento, incumplimiento legal o alternativas mejores. Requiere análisis, autorización y plan de migración.
11. Un Indicador de Calidad de Integraciones consolida disponibilidad, respuesta, errores, seguridad, cumplimiento, soporte, costos y recuperación. Los objetivos numéricos se definirán con datos operativos.
12. Las responsabilidades internas se separan en técnica, financiera, seguridad, administrativa y dirección general. Una persona puede asumir varios roles al inicio, pero las acciones y autorizaciones importantes mantienen trazabilidad.
13. Los conflictos de interés se declaran y registran. Una persona con interés personal o económico no decide por sí sola la contratación; se utiliza revisión independiente y se documenta la selección.
14. Las contrataciones se autorizan según impacto económico y operativo: pequeñas dentro de presupuesto por responsable del área; importantes con revisión técnica y financiera; críticas por administración general; renovaciones después de revisar costo y desempeño; excepciones con justificación. Los límites monetarios quedan pendientes.
15. Los gastos recurrentes se registran por frecuencia, contrato y proveedor; se comparan con presupuesto y beneficio; se alertan renovaciones y se detectan servicios duplicados o infrautilizados.
16. Se mantienen presupuestos mensuales y anuales por categoría (infraestructura, almacenamiento, pagos, correo, seguridad, análisis, respaldos), con responsables, gasto real, alertas y autorización de ampliaciones. Como ejemplo inicial de umbrales se aprobaron alertas al 70 %, 85 % y 100 %; los importes quedan pendientes.
17. Los costos se asignan por perfil comercial cuando el consumo directo es medible. Los costos compartidos se distribuyen con criterios documentados de uso; la infraestructura general se conserva como costo común.
18. La rentabilidad por plan compara ingresos de suscripciones con costos variables y operativos; distingue margen bruto de ganancia neta.
19. Si un perfil genera costos superiores a sus ingresos, se analiza el origen, normalidad y posible abuso, se revisan límites y optimización y se evalúan planes adecuados. No se penaliza automáticamente el uso legítimo incluido ni se generan cobros adicionales sin autorización.
20. Los planes tendrán límites claros por recurso: almacenamiento, transferencia, publicaciones, sucursales, colaboradores, operaciones/solicitudes y capacidad de procesamiento, además de funcionalidades disponibles. Se informan antes de contratar y se muestran indicadores de consumo.
21. Al aproximarse al límite se notifica al titular. Al alcanzar el límite, el comportamiento depende del recurso: se conserva la información existente, no se elimina automáticamente y se restringen solo nuevas operaciones que excedan la capacidad. Se puede liberar espacio o ampliar plan/capacidad con autorización; no todos los límites tienen el mismo efecto.

## 5. Decisiones pendientes de cuantificación o especificación

No se consideran definidas por el solo hecho de aprobar los criterios generales:

- Precios finales, catálogo definitivo de planes y límites numéricos de cada plan.
- Cálculo exacto de prorrateos, redondeos, impuestos y condiciones de pasarela.
- Tiempos exactos de reclamaciones, conservación de logs y frecuencia/intervalos de copias incrementales.
- Metas de disponibilidad, rendimiento, recuperación, RTO y RPO por servicio.
- Proveedores concretos, contratos, tarifas, umbrales monetarios de autorización y presupuestos reales.
- Método de medición y reparto para cada costo compartido.
- Política detallada de reembolsos y plazos del proveedor.
- Reglas legales específicas de conservación, eliminación, anonimización y notificación de incidentes, sujetas a revisión normativa.
- Mecanismos técnicos y versiones de cada integración, que se definirán en diseño técnico.
- Umbrales cuantitativos del Indicador de Calidad de Integraciones.

## 6. Relación con otros documentos

- [04 — Perfil comercial](./04-perfil-comercial.md): titularidad, administración y ciclo de vida del perfil.
- [03 — Roles y permisos](../03-roles-permisos/README.md): autorización por rol, responsabilidad y alcance.
- [08 — Gestión de pedidos de restaurante](../08-pedidos/gestion-pedidos-restaurante.md): pedidos, reservas y conciliación de operaciones.
- [README de análisis funcional](./README.md): ubicación de esta especificación transversal.

## 7. Trazabilidad

Consolidación de las decisiones aprobadas por el usuario durante las conversaciones de análisis funcional de ROSLYNDER, puntos 1–162 y 197–203, hasta el 2026-12-14. Los puntos 163–196 se documentan en el archivo complementario de visibilidad, publicidad, compradores y confianza. Los puntos 128–162 corresponden al desarrollo de autenticidad, fallos, desacoplamiento, costos, privacidad, gobierno, criticidad, recuperación y límites de consumo de proveedores e integraciones externas.

Este documento registra decisiones funcionales y criterios aprobados; no sustituye la revisión técnica, legal ni financiera que corresponda antes de implementar.

## 8. Gestión de incidencias, conocimiento y mejora continua

### 8.1 Atención, escalamiento y cierre (puntos 197–198)

1. Las incidencias sin atención dentro del tiempo objetivo generan recordatorios al responsable y, si continúan sin atenderse, se escalan automáticamente a un responsable superior. Las incidencias críticas pueden escalarse inmediatamente.
2. Se registran por separado tres tiempos: respuesta (hasta la primera atención), investigación (análisis del problema) y resolución (hasta su solución).
3. Al cerrar una incidencia, el responsable documenta la solución aplicada y se evalúa si el problema quedó realmente resuelto, si se cumplieron los tiempos y si hacen falta medidas preventivas.
4. Si la solución resulta insuficiente, la incidencia puede reabrirse. Se conserva el historial de evaluación, responsables, medidas correctivas y preventivas.

### 8.2 Conocimiento y prevención (puntos 199–200, 202)

1. ROSLYNDER mantendrá una base de conocimientos interna con problemas frecuentes, causas conocidas, soluciones comprobadas, módulo/servicio afectado, nivel de gravedad, fecha y responsable de actualización.
2. La base de conocimientos es interna y no se expone a vendedores ni compradores. Un centro de ayuda público, si se decide posteriormente, será independiente.
3. Las soluciones se revisan y actualizan cuando dejan de ser válidas; los equipos pueden consultar incidentes anteriores para evitar investigaciones repetidas.
4. Se mantiene un registro de problemas conocidos aunque todavía no exista una solución definitiva. Incluye síntomas, impacto, causas conocidas o desconocidas, medidas temporales, estado de investigación, responsable y fecha de actualización.
5. Los problemas conocidos se distinguen entre abiertos, en investigación, con solución temporal y resueltos definitivamente.
6. El análisis de incidencias históricas puede detectar recurrencias, módulos con aumento de fallos y patrones relacionados con operaciones o cambios técnicos. Puede generar alertas preventivas, sin presentar una predicción como fallo confirmado.

### 8.3 Causas raíz y relación con cambios técnicos (puntos 201 y 203)

1. Para problemas relevantes se aplica análisis de causas raíz (RCA): definir el problema y sus efectos, recopilar registros y evidencias, reconstruir lo ocurrido, identificar causa principal y factores contribuyentes, definir acciones correctivas/preventivas y verificar su eficacia.
2. La investigación distingue el síntoma visible de la causa real; por ejemplo, una reserva duplicada puede originarse en una falla de comunicación o concurrencia y no necesariamente en el módulo de pedidos.
3. Las incidencias se relacionan con cambios técnicos, actualizaciones y despliegues recientes para facilitar la identificación de causas probables.
4. Cuando un cambio haya provocado una falla, se podrá evaluar una reversión controlada a una versión estable, preservando los datos y operaciones posteriores y verificando la integridad antes de reanudar el servicio.
5. Las relaciones entre cambio e incidencia son evidencia para investigar, no prueba automática de causalidad. Se documentan la evaluación y la decisión de revertir o corregir.


## 9. Relación con asistentes y servicios de inteligencia artificial (puntos 261–269)

ROSLYNDER contempla una capa propia de integración de IA para desacoplar los asistentes de proveedores concretos, permitir comparar modelos y controlar consumo, presupuestos y créditos por perfil. La misma cuenta podrá consultar un resumen consolidado de perfiles autorizados, sin mezclar saldos ni gastos. Los créditos incluidos y los paquetes comprados se gestionarán por separado; se controlarán duplicados, conciliación de consumos, privacidad y condiciones de los proveedores. La especificación funcional completa de soporte y asistentes de IA se encuentra en [soporte-atencion-y-asistentes-ia.md](./soporte-atencion-y-asistentes-ia.md). La aprobación de estas capacidades no implica seleccionar proveedor ni incorporarlas todas al MVP.


## Requisitos complementarios aprobados — puntos 755–758 (actualizado 2026-12-21)

**755. Gestión de liquidaciones y pagos a vendedores.** ROSLYNDER deberá registrar los cobros relacionados con operaciones comerciales, las comisiones aplicables, los saldos pendientes, las liquidaciones y los pagos a vendedores. El seguimiento incluirá devoluciones y contracargos, con trazabilidad de importes, estados, movimientos y comprobantes. La elección del modelo de intermediación de pagos, así como sus implicaciones legales y operativas en Ecuador, queda expresamente pendiente de evaluación; este requisito no autoriza a asumir custodia o distribución de fondos ni selecciona una pasarela o proveedor.

### Detalle de los puntos 756–758 (2026-12-20; precisión incorporada 2026-12-21)

**756. Gestión de facturación y documentos comerciales.** Generar, conservar y permitir consultar documentos relacionados con operaciones comerciales: comprobantes de pedidos, facturas, notas de crédito, comprobantes de pago, recibos de liquidaciones, documentos de suscripciones e historial de facturación. Cada documento deberá poder relacionarse con la operación correspondiente (por ejemplo, un pedido de $150), el cobro o pago, las comisiones y, cuando corresponda, la liquidación. Se distinguirá el comprobante interno de ROSLYNDER —que resume o acredita una operación dentro de la plataforma— de la factura electrónica tributaria exigible: el comprobante interno no la sustituye. Se diferenciará la facturación propia de ROSLYNDER (por sus servicios, como suscripciones o comisiones) de la facturación que corresponda emitir al vendedor por su venta. El diseño contemplará futuras integraciones con proveedores de facturación electrónica y los requisitos aplicables del SRI en Ecuador; no se selecciona proveedor ni se determina aquí la obligación tributaria particular de cada contribuyente.

**757. Impuestos y obligaciones tributarias.** Mantener reglas tributarias configurables y vigentes por fecha para impuestos, descuentos, comisiones y documentos fiscales, de acuerdo con las obligaciones aplicables en Ecuador. Las tarifas no deben quedar fijadas permanentemente en código.

**758. Políticas comerciales versionadas.** Mantener políticas y condiciones documentadas, fechadas, versionadas y consultables, vinculadas a su período de vigencia.


## Consolidación funcional — puntos 791–819 (2026-12-20)

**791. Facturación de servicios ROSLYNDER.** Facturar suscripciones, publicidad y comisiones; registrar impuestos, pagos, rechazos, devoluciones, historial y comprobantes; separar ingresos propios de ventas de vendedores.

**792. Métodos de pago.** Administrar métodos habilitados, estados y seguridad; no almacenar datos completos de tarjetas y separar pagos de productos de servicios ROSLYNDER.

**794. Transacciones financieras.** Identificador único, operación, importe, moneda, fecha, proveedor, estado y referencias; idempotencia y auditoría.

**795. Conciliación.** Comparar registros internos con proveedor/banco; detectar duplicados y diferencias, registrar comisiones, reembolsos y contracargos.

**796. Comisiones.** Modelos fijos o porcentuales, pagador y reglas por categoría/servicio; historial y no retroactividad; distinguir comisión de pasarela e impuestos.

**797. Liquidaciones a vendedores.** Complementa el punto 755: controlar importes pendientes/netos, estados, comprobantes e historial, sin asumir custodia o distribución de fondos hasta definir y evaluar el modelo correspondiente.

**798. Contracargos y disputas de pago.** Casos, motivos, evidencias, plazos del proveedor, notificaciones, resultados y ajustes auditables.

**799. Prevención de pérdidas financieras.** Detectar duplicados, reembolsos inconsistentes, saldos negativos y diferencias; alertar sin presumir fraude.

**800. Cuentas y saldos.** Calcular saldos desde movimientos; no editarlos manualmente. Ventas externas declaradas sirven para estadísticas/inventario, pero no son fondos ni ingresos de ROSLYNDER ni generan comisión automática.

**801. Registros contables.** Organizar ingresos, gastos, proveedores, impuestos, comprobantes y exportaciones; no sustituye contabilidad profesional ni obligaciones SRI.

**802. Presupuestos.** Presupuestos por período, ingresos/gastos, límites, desviaciones y proyecciones.

**803. Rentabilidad.** Analizar ingresos, costos fijos/variables, resultados, rentabilidad por fuente y punto de equilibrio.

**804. Costos operativos y tecnológicos.** Registrar dominio, hosting, servidores, DB, APIs, pasarela, correo, seguridad, respaldos y desarrollo.

**805. Flujo de caja.** Controlar entradas/salidas reales y pendientes; separar recursos propios y fondos de terceros.

**806. Cuentas por cobrar/pagar.** Registrar obligaciones, vencimientos, pagos parciales, alertas y comprobantes; no mezclar fondos vendedores con cuentas ROSLYNDER.

**807. Reservas financieras.** Gestionar fondos de contingencia y mantenimiento, aportaciones, usos autorizados e historial, separados de fondos vendedores.

**808. Inversiones y activos.** Registrar equipos, licencias e infraestructura, costos, responsables, garantías y mantenimiento; clasificación contable sujeta a profesional.

**809. KPI financieros.** Medir MRR, ingresos, costos, margen, break-even, CAC, ARPU, churn y rentabilidad con definiciones verificables.

**810. Obligaciones tributarias.** Controlar obligaciones según forma jurídica/actividad en Ecuador, impuestos, retenciones, comprobantes, vencimientos y cambios normativos, con validación contable.

**811. Auditoría financiera.** Evidencia de ingresos, gastos, tarifas, pagos, reembolsos, liquidaciones, conciliaciones, permisos y cambios; no alterar registros silenciosamente.

**812. Cierres financieros.** Consolidar períodos, revisar pendientes, pagos, comisiones, devoluciones y diferencias; autorizar cierres y registrar reaperturas. No sustituye cierres oficiales contables/tributarios.

**813. Escenarios y proyecciones.** Comparar escenarios conservador, moderado y optimista con supuestos explícitos y resultados reales.

**814. Financiamiento empresarial.** Registrar aportaciones, préstamos/inversionistas potenciales, condiciones, cuotas, intereses, vencimientos y documentos; no implica buscar inversión ahora.

**815. Planificación estratégica.** Misión, visión, objetivos, mercado, crecimiento, inversiones, KPI y revisiones; no obliga a incluir todo en MVP.

**816. Mercado y competencia.** Investigar competidores, modelos, planes, comisiones, funciones, necesidades y tendencias con fuentes/fechas.

**817. Segmentación de mercado.** Organizar compradores/vendedores por necesidades y actividad; segmentos no son roles ni exigen cuentas separadas.

**818. Propuesta de valor.** Definir beneficios para compradores, vendedores, mayoristas, restaurantes y servicios, evaluando diferenciación y sostenibilidad.

**819. Marca e identidad corporativa.** Gestionar nombre, logotipo, colores, tipografías, lineamientos, usos, protección e historial; distinguir marca registrada y dominio.

**Pendiente de aprobación:** el punto 793, gestión de proveedores de servicios de pago, sigue propuesto porque no se recuperó confirmación explícita. Los puntos 791–792 y 794–819 fueron aprobados conceptualmente.


## Consolidación funcional — puntos 1545–1574 (2026-12-26)

Los puntos 1545–1574 fueron aprobados conceptualmente por el usuario. Amplían la importación e integración de sistemas empresariales, la gestión de proveedores tecnológicos y el ciclo de vida de los servicios contratados.

### 1545–1551. Importación, integración y administración

**1545. Importación de información comercial desde archivos externos.** Permitir importar Excel/CSV de productos, inventarios, listas de precios, proveedores, clientes y operaciones externas autorizadas. Incluir mapeo de columnas, vista previa, detección de errores y duplicados, corrección o exclusión de registros, procedencia y fecha. La empresa revisa y confirma; no se sobrescribe información sin autorización.

**1546. Sincronización de información con sistemas externos.** Conectar ERP, contabilidad, inventario y otros sistemas, con sincronización unidireccional o bidireccional de datos autorizados. Configurar tipos de datos, frecuencia, historial y resolución de conflictos. Las integraciones son opcionales y no alteran automáticamente pedidos confirmados ni históricos.

**1547. Gestión de conexiones e integraciones empresariales.** Ofrecer un panel para consultar conexiones activas, inactivas, pendientes o con errores; administrar permisos por información, sucursal y actividad; activar, pausar o desconectar; renovar autorizaciones y consultar responsables e historial. Desconectar no elimina los datos ya registrados.

**1548. Gestión de errores y recuperación de sincronizaciones.** Detectar y clasificar errores, mostrar registros procesados y fallidos, permitir reintentos seguros sin duplicados y registrar conflictos y recuperaciones. La reversión solo será controlada y segura; no se revertirán automáticamente pedidos, pagos o documentos confirmados.

**1549. Centro de actividad e integración empresarial.** Centralizar la consulta de integraciones, importaciones, exportaciones, sincronizaciones, errores y conflictos, con filtros, responsables, reportes y acceso al detalle. Es una vista informativa; no sustituye inventario, contabilidad, pedidos ni auditoría y respeta permisos.

**1550. Gestión de límites y consumo de integraciones empresariales.** Controlar solicitudes, consumo y frecuencia por integración o plan, con métricas, alertas, historial y posibles restricciones temporales ante consumo anormal. Los límites deben ser transparentes y no bloquear el marketplace ni operaciones confirmadas.

**1551. Catálogo de integraciones y servicios compatibles.** Publicar integraciones y servicios de contabilidad, ERP, inventario, facturación, logística, pagos y otros, indicando funciones, costos, requisitos, versiones y estado (oficial, tercero o en evaluación). La inclusión en el catálogo no constituye garantía de calidad o compatibilidad absoluta.

### 1552–1556. Proveedores, desarrolladores y calidad

**1552. Registro y administración de proveedores tecnológicos.** Permitir a proveedores y desarrolladores registrar sus sistemas, servicios, documentación, condiciones y contactos. Evaluar aspectos técnicos y de seguridad, versiones e incidencias; suspender integraciones riesgosas. El registro no concede acceso automático a datos empresariales.

**1553. Portal de desarrolladores e integradores externos.** Proporcionar documentación API, autenticación y autorización, entorno de pruebas separado, credenciales de prueba, versiones, ejemplos, diagnóstico y registro de aplicaciones con permisos y límites. No habilitar acceso libre a datos reales.

**1554. Gestión del ciclo de vida de las integraciones.** Administrar estados desde solicitud, desarrollo y pruebas hasta evaluación, aprobación, activación, suspensión y retiro. Registrar versiones, compatibilidad, mantenimiento, avisos y transición. El desarrollo no accede a operaciones reales; suspender bloquea nuevas operaciones de la integración y retirar no elimina datos existentes.

**1555. Evaluación y seguimiento de la calidad de las integraciones.** Medir disponibilidad, tiempos de respuesta, errores, interrupciones, sincronización y seguridad. Conservar historial, alertas y acciones correctivas, distinguiendo fallos de ROSLYNDER, proveedor o conexión. Los indicadores no atribuyen responsabilidad automáticamente.

**1556. Gestión de incidentes de seguridad en integraciones.** Detectar accesos anormales o credenciales comprometidas, registrar incidentes, revocar permisos, suspender conexiones proporcionalmente, notificar, conservar evidencias, investigar y gestionar recuperación/reactivación. Una alerta no confirma por sí sola un ataque; aplicar la normativa de protección de datos.

### 1557–1564. Acuerdos, costos, conflictos y continuidad

**1557. Responsabilidades y acuerdos de servicio de integraciones externas.** Documentar responsabilidades, disponibilidad, soporte, tiempos de respuesta, mantenimientos, seguridad, datos, continuidad, suspensión y terminación. Registrar acuerdos e incumplimientos; ROSLYNDER no asume automáticamente la responsabilidad por fallos de terceros.

**1558. Gestión de costos y facturación de integraciones externas.** Mostrar costos de ROSLYNDER y de terceros, tarifas fijas o variables, consumo y transacciones, acumulados, facturas, renovaciones, vencimientos y cambios. No ejecutar cobros externos sin autorización; cada proveedor responde por sus cobros y documentos.

**1559. Valoraciones y opiniones sobre proveedores tecnológicos.** Permitir valoraciones de usuarios que hayan utilizado el servicio, comentarios, evidencias y respuestas del proveedor. Mantener historial, reportes y revisión contra manipulación. Una opinión no demuestra por sí sola incumplimiento.

**1560. Resolución de conflictos entre empresas y proveedores tecnológicos.** Registrar reclamaciones sobre servicios, integraciones, cobros, interrupciones o incumplimientos; incluir partes, motivos, evidencias, respuestas, comunicaciones, acuerdos, revisión y estado. ROSLYNDER facilita el proceso, pero no actúa automáticamente como juez o árbitro ni modifica pagos, facturas o contratos por sí mismo.

**1561. Protección y portabilidad de los datos al finalizar una integración.** Permitir exportar datos empresariales en formatos utilizables, consultar intercambios y pendientes, transferir información a otra integración y conservar los registros propios de ROSLYNDER. Respetar derechos de terceros, permisos, obligaciones legales y trazabilidad de exportaciones.

**1562. Continuidad operativa cuando una integración externa deja de funcionar.** Permitir operar directamente en ROSLYNDER, indicar datos desactualizados y pendientes, registrar cambios manuales con origen y responsable, mantener colas de sincronización y evitar sobrescrituras al reanudar. Las operaciones independientes del sistema no deben bloquearse; la sincronización posterior requiere controles.

**1563. Gestión de respaldos y recuperación de información de integraciones.** Respaldar datos y configuraciones relevantes, mantener versiones, permitir recuperación controlada y probar restauraciones. Proteger respaldos, limitar accesos y evitar duplicar operaciones al recuperar.

**1564. Monitoreo de disponibilidad y continuidad de servicios externos.** Supervisar disponibilidad, lentitud, intermitencia, interrupciones y mantenimientos; registrar duración, frecuencia, avisos y origen cuando sea comprobable. No atribuir responsabilidad sin evidencia ni bloquear funciones independientes.

### 1565–1571. Dependencias, continuidad y gobierno del ecosistema

**1565. Gestión de dependencias tecnológicas empresariales.** Identificar sistemas externos y procesos que dependen de ellos, criticidad, impacto, alternativas y dependencia de un único proveedor. Cada empresa define criticidad y confidencialidad; ROSLYNDER no cambia conexiones automáticamente.

**1566. Planificación y pruebas de continuidad de integraciones.** Registrar planes, procedimientos alternativos, pruebas controladas, recuperación, sincronización posterior, resultados, tiempos, errores y mejoras. Evitar interrumpir producción sin autorización; una prueba exitosa no garantiza ausencia futura de incidentes.

**1567. Indicadores globales de salud del ecosistema de integraciones.** Ofrecer a la administración métricas de integraciones activas, suspendidas o retiradas, disponibilidad, rendimiento, incidencias, consumo, incidentes de seguridad y tendencias. No revelar datos privados ni imponer sanciones automáticas; distinguir métricas reales, estimadas y alertas.

**1568. Gestión de auditorías de integraciones y proveedores tecnológicos.** Registrar alcance, permisos, accesos, credenciales, acuerdos, incidentes, cumplimiento, hallazgos, evidencias, respuestas, acciones correctivas y seguimiento. Aplicar acceso mínimo y confidencialidad; un hallazgo no implica incumplimiento confirmado.

**1569. Gestión de certificaciones y acreditaciones tecnológicas.** Registrar entidad emisora, alcance, documentos, vigencia y renovación de certificaciones. Distinguir declaraciones de verificaciones; no mostrar certificaciones vencidas como vigentes ni presentar evaluaciones internas como acreditaciones oficiales.

**1570. Transparencia y ficha pública de proveedores tecnológicos.** Mostrar proveedor, servicios e integraciones, estado de evaluación/habilitación, certificaciones, valoraciones, indicadores disponibles, condiciones y soporte. Publicar solo información autorizada y suficientemente sustentada; los indicadores no son garantía absoluta.

**1571. Gestión de categorías y especialidades de proveedores tecnológicos.** Clasificar proveedores por especialidad —ERP, contabilidad, inventario, facturación, logística, pagos, seguridad y otras—, sectores y tamaños de empresa. Permitir múltiples especialidades y filtros; distinguir categorías declaradas de verificadas. La clasificación no equivale a certificación.

### 1572–1574. Contratación y ciclo de vida de servicios tecnológicos

**1572. Solicitudes y contratación de servicios tecnológicos.** Permitir que las empresas soliciten información y cotizaciones, describan necesidades, reciban y comparen propuestas, acepten o rechacen y documenten acuerdos o contratos. Una solicitud no es contratación; la aceptación debe ser expresa. Los contratos y pagos pueden realizarse fuera de ROSLYNDER.

**1573. Gestión del ciclo de vida de los servicios tecnológicos contratados.** Registrar proveedor, servicio, alcance, precio, condiciones, inicio, vigencia y renovación; seguir implementación, soporte, mantenimiento, cambios, suspensiones, cancelaciones y finalización. Contratar no significa que el servicio esté implementado o funcionando. Las modificaciones relevantes requieren aceptación y el cierre no elimina automáticamente registros ni documentos.

**1574. Gestión de entregables y aceptación de servicios tecnológicos.** Registrar entregables acordados —instalación, configuración, migración, capacitación o módulos—, responsables, fechas, avances y evidencias. Permitir revisión y pruebas, aceptación expresa, rechazo justificado o solicitud de correcciones; conservar versiones e historial. Una entrega realizada no equivale a aceptación y ROSLYNDER no certifica técnicamente el resultado por defecto.

**Pendientes transversales:** renovaciones automáticas, garantías, niveles de soporte, plazos de aceptación, plantillas de entregables, criterios de pruebas y procedimientos de suspensión quedan para definición posterior.

**Estado:** puntos 1545–1574 aprobados conceptualmente al 2026-12-26; no implican implementación ni inclusión automática en el MVP.


## Consolidación funcional — puntos 1575–1600 (2026-12-26)

Los puntos **1575–1600** fueron aprobados conceptualmente por el usuario el 2026-12-26. Amplían la gestión de servicios tecnológicos contratados hacia garantías, soporte, mantenimiento, activos, licencias y proyectos de implementación tecnológica.

### 1575–1582. Garantías, soporte, mantenimiento y activos

**1575. Gestión de garantías de servicios y entregables tecnológicos.** Registrar garantías ofrecidas por proveedores y asociarlas con contratos, servicios o entregables; documentar inicio, vencimiento, cobertura, exclusiones, solicitudes, evidencias, respuestas, correcciones y resolución. No todos los servicios incluyen garantía; las condiciones proceden del acuerdo. Solicitar atención no significa que la garantía haya sido aceptada. El vencimiento no elimina el historial de reclamaciones anteriores.

**1576. Gestión de niveles de servicio y tiempos de atención (SLA).** Registrar tiempos comprometidos de respuesta y resolución, horarios, prioridades, gravedad, interrupciones y solicitudes; medir resultados frente a los acuerdos y generar alertas. Deben distinguirse respuesta y resolución, y considerar calendarios y condiciones pactadas. Una alerta no determina por sí sola responsabilidad.

**1577. Gestión de soporte técnico y mesa de ayuda empresarial.** Crear solicitudes, clasificarlas, asociarlas con contratos, servicios, integraciones o entregables, asignar responsables, registrar conversaciones, evidencias, diagnósticos, soluciones y estados, y permitir reapertura cuando persista el problema. Una solicitud no implica soporte gratuito; se respetan permisos y condiciones comerciales.

**1578. Gestión de mantenimiento preventivo y correctivo de sistemas tecnológicos.** Planificar intervenciones preventivas y registrar mantenimientos correctivos, activos o servicios afectados, responsables, actividades, resultados, evidencias, recomendaciones e interrupciones. Programar no equivale a ejecutar; los cambios en producción requieren las autorizaciones acordadas.

**1579. Gestión de cambios y actualizaciones de sistemas tecnológicos.** Registrar solicitudes, sistemas afectados, motivo, impacto, riesgos, responsables, autorizaciones, fechas, versiones, pruebas, resultados y reversión. Una actualización disponible no debe instalarse automáticamente. Los cambios fallidos se documentan y los sistemas productivos se protegen mediante controles y autorizaciones.

**1580. Gestión de activos tecnológicos empresariales.** Registrar equipos, servidores, redes, software y otros activos; identificar características, ubicación, sucursal, responsable, estado, adquisición, contratos y garantías; controlar asignaciones, movimientos, mantenimiento y bajas. El registro no certifica existencia física ni propiedad. Los activos por sucursal permanecen identificados individualmente.

**1581. Gestión de licencias y derechos de uso de software.** Controlar fabricante, producto, modalidad, cantidad disponible y asignada, usuarios/equipos, condiciones, vigencia, renovación y documentos. Distinguir licencias adquiridas, gratuitas, abiertas y de prueba. Registrar no valida automáticamente autenticidad ni sustituye el cumplimiento de los términos del fabricante.

**1582. Gestión de inventario de repuestos y suministros tecnológicos.** Registrar repuestos y suministros, compatibilidad, ubicación, existencias, reservas, entradas, salidas, devoluciones, ajustes, proveedores, costos y niveles mínimos. Distinguir físico, reservado y disponible; los elementos dañados o retenidos no están disponibles. Mantener separado este inventario del comercial, aunque puedan coexistir en una empresa.

### 1583–1593. Administración de proyectos e implementación

**1583. Gestión de proyectos de implementación tecnológica.** Crear proyectos vinculados a contratos o servicios; definir alcance, objetivos, fases, tareas, responsables, fechas, dependencias, avances, bloqueos, evidencias, entregables, reuniones y aceptación por etapas. Los cambios de alcance requieren autorización y una tarea completada no equivale a aceptación de fase.

**1584. Gestión de riesgos en proyectos tecnológicos.** Identificar riesgos técnicos, económicos, operativos, de seguridad, legales y de planificación; evaluar probabilidad e impacto, asignar responsables y medidas preventivas/correctivas, registrar incidentes y planes de contingencia. Un riesgo no significa que el evento haya ocurrido ni que necesariamente ocurrirá.

**1585. Gestión de presupuesto y costos de proyectos tecnológicos.** Registrar presupuestos iniciales, costos por fase y categoría, importes estimados, aprobados y ejecutados, cambios, gastos adicionales, documentos y desviaciones. Diferenciar costos de ROSLYNDER y de terceros, así como operaciones internas y externas. No sustituye la contabilidad oficial y los cambios requieren autorización.

**1586. Gestión de recursos humanos y equipos de trabajo en proyectos tecnológicos.** Registrar participantes internos y externos, roles, funciones, competencias declaradas, disponibilidad, tareas, horas, sustituciones y asignaciones. La participación no concede acceso general; las horas no constituyen nómina ni comprobante laboral, y las competencias declaradas no son certificaciones verificadas.

**1587. Gestión de comunicaciones y reuniones de proyectos tecnológicos.** Programar reuniones, participantes y agendas; registrar actas, decisiones, acuerdos, responsables, fechas, documentos y conversaciones vinculadas a tareas. Una conversación no modifica automáticamente contratos o presupuestos; los cambios importantes requieren aceptación expresa de representantes autorizados.

**1588. Gestión de pruebas y control de calidad de proyectos tecnológicos.** Crear planes y casos de prueba, definir resultados esperados, asignar responsables, registrar estados, evidencias, defectos, gravedad, correcciones y nuevas pruebas. Distinguir pruebas técnicas del proveedor y aceptación funcional de la empresa. Una prueba aprobada no garantiza ausencia total de errores.

**1589. Gestión de capacitación y transferencia de conocimientos tecnológicos.** Registrar planes, contenidos, instructores, participantes, sesiones, asistencia, materiales, evaluaciones y transferencia de conocimientos. Programar no significa impartir; asistencia no acredita automáticamente competencia. Distinguir certificados de constancias y respetar derechos de autor de los materiales.

**1590. Gestión de documentación técnica y manuales de sistemas.** Organizar manuales y documentos por sistema, módulo, equipo y proyecto; registrar autor, proveedor, fecha, versión, permisos, revisiones, entregas pendientes e historial. Una entrega no equivale a aceptación y ROSLYNDER no certifica la exactitud técnica del contenido.

**1591. Gestión de propiedad intelectual y titularidad de desarrollos tecnológicos.** Documentar desarrollos, autores, titulares declarados, acuerdos, derechos de uso, componentes propios/de terceros/abiertos, restricciones, entregas de código fuente y cambios de titularidad. Autoría y titularidad pueden diferir; pagar un desarrollo no transfiere automáticamente todos los derechos. La titularidad legal no la determina ROSLYNDER.

**1592. Gestión de confidencialidad y acuerdos de no divulgación (NDA).** Registrar partes, participantes autorizados, vigencia, condiciones, información protegida, documentos firmados, accesos, incidentes y modificaciones. Un acuerdo registrado no equivale a validación legal. La confidencialidad no elimina derechos ni obligaciones legales.

**1593. Gestión de continuidad y transferencia tecnológica al finalizar contratos.** Planificar transición, documentación, respaldos, configuraciones, conocimientos, código fuente cuando corresponda, accesos, responsables, fechas y aceptación. Respetar contratos, licencias y propiedad intelectual; no transferir credenciales en documentos públicos. La finalización no elimina automáticamente información que deba conservarse.

### 1594–1599. Selección, contratación y cumplimiento de proveedores

**1594. Gestión de evaluación y selección de proveedores tecnológicos para proyectos.** Definir necesidades y requisitos; buscar y comparar proveedores, propuestas, experiencia, certificaciones, valoraciones, soporte, garantías y SLA; registrar criterios, ponderaciones, preselección y decisión. La selección corresponde a la empresa y no constituye por sí sola contratación.

**1595. Gestión de licitaciones y concursos privados de servicios tecnológicos.** Publicar necesidades y requisitos, establecer fechas, invitar proveedores o admitir postulaciones, recibir propuestas, preguntas y aclaraciones, evaluar y comunicar resultados, conservando trazabilidad. Participar no garantiza adjudicación. No sustituye procedimientos de contratación pública.

**1596. Gestión de contratos tecnológicos con múltiples proveedores.** Asociar varios proveedores a un proyecto, documentar contratos, alcances, responsabilidades, dependencias, hitos, entregables, cambios, riesgos y coordinación. La participación conjunta no crea automáticamente relaciones contractuales entre proveedores; las responsabilidades compartidas deben documentarse.

**1597. Gestión de subcontratación de servicios tecnológicos.** Identificar subcontratistas, actividades, responsables, autorizaciones, acuerdos, entregables y accesos a sistemas o información. Respetar contrato principal y normativa. La subcontratación no crea automáticamente relación contractual directa entre subcontratista y cliente; el proveedor principal conserva las responsabilidades que le correspondan.

**1598. Gestión de conflictos de interés de proveedores tecnológicos.** Registrar declaraciones, relaciones relevantes, concursos, contratos, proyectos, medidas preventivas, revisiones y decisiones. Un posible conflicto no demuestra conducta indebida; la información debe tratarse confidencialmente y las medidas deben ser proporcionales.

**1599. Gestión de cumplimiento normativo y regulatorio de servicios tecnológicos.** Registrar requisitos aplicables por jurisdicción y actividad, responsables, evidencias, fechas de revisión, observaciones, posibles incumplimientos, acciones correctivas y alertas. Una declaración o documento no prueba por sí solo cumplimiento. ROSLYNDER no sustituye auditoría ni asesoría jurídica.

### 1600. Supervisión consolidada

**1600. Panel integral de administración de proyectos tecnológicos.** Reunir en un dashboard proyectos activos, pendientes, suspendidos y finalizados; fases, tareas, cronogramas, costos, responsables, riesgos, soporte, proveedores, contratos, subcontratistas, entregables, pruebas, garantías y SLA. Respetar permisos, diferenciar datos registrados, estimados y verificados, y conservar históricos. El panel no sustituye los módulos especializados ni modifica contratos o presupuestos.

**Relaciones y alcance transversal:** estos puntos se conectan con los requisitos previos de integraciones, proveedores tecnológicos, contratación, servicios y entregables (1545–1574), y amplían la coordinación de proyectos empresariales. Las garantías, SLA, soporte, mantenimiento, activos y licencias pueden relacionarse con los servicios contratados sin convertirse en obligaciones automáticas para todos los proveedores.

**Pendientes transversales:** calendarios y pausas de SLA; compensaciones; canales de soporte remoto/presencial; ventanas de mantenimiento; pruebas automatizadas y de seguridad; QR e inventario físico; auditorías de licencias; presupuestos por etapas y monedas; Gantt y metodologías; firma electrónica; criterios de transferencia; RFP y subastas; límites de subcontratación; biblioteca normativa por país; y KPI ejecutivos. No se completan por inferencia.

**Estado:** puntos 1575–1600 aprobados conceptualmente el 2026-12-26. Son requisitos funcionales, no funcionalidades implementadas ni compromiso automático de MVP. GitHub es la fuente principal; Notion conserva la copia de consulta y memoria compartida.


## 1601–1633. Gobierno, operación, evolución y seguridad tecnológica

**1601. Gestión de cierre y evaluación posterior de proyectos tecnológicos.** Registrar cierre, entregables, aceptación, incidencias abiertas, lecciones aprendidas y evaluación final. El cierre administrativo no elimina obligaciones pendientes.

**1602. Seguimiento de beneficios y resultados posteriores a la implementación.** Comparar objetivos y beneficios esperados con resultados observados, usando períodos y fuentes identificados. Distinguir resultados medidos de estimaciones.

**1603. Gestión de auditoría y trazabilidad de proyectos tecnológicos.** Conservar quién realizó o autorizó acciones, cambios, decisiones, entregables y evidencias, con fechas e historial protegido según permisos.

**1604. Gestión de indicadores de desempeño de proyectos tecnológicos.** Definir y consultar indicadores de avance, calidad, costo, plazo, riesgos y resultados. Distinguir el desempeño de ROSLYNDER, el de servicios externos y el de las integraciones.

**1605. Gestión de mejoras y evolución tecnológica de ROSLYNDER.** Recibir, evaluar, priorizar y dar seguimiento a mejoras del sistema, justificando impacto, riesgos, dependencias y resultados.

**1606. Gestión de versiones y actualizaciones de software.** Identificar versiones, cambios, compatibilidad, pruebas, autorizaciones, despliegues y posibilidad de reversión. Una versión disponible no se instala automáticamente.

**1607. Gestión de ambientes tecnológicos.** Diferenciar ambientes de desarrollo, pruebas, preproducción y producción, con configuraciones, accesos y datos adecuados a cada uno. Evitar que pruebas afecten operaciones reales.

**1608. Gestión de infraestructura tecnológica.** Inventariar y administrar los recursos de cómputo, red, almacenamiento y servicios que sostienen ROSLYNDER, sus responsables, configuraciones y dependencias.

**1609. Gestión de monitoreo y observabilidad del sistema.** Observar disponibilidad, rendimiento, errores, capacidad y comportamiento de servicios mediante métricas, registros y alertas, respetando privacidad y retención.

**1610. Gestión de incidentes tecnológicos.** Registrar, clasificar, priorizar, atender y cerrar interrupciones o degradaciones, documentando impacto, comunicación, responsables y recuperación.

**1611. Gestión de problemas y análisis de causa raíz.** Investigar incidentes recurrentes o relevantes, identificar causas y acciones preventivas, y comprobar si las correcciones reducen su recurrencia.

**1612. Gestión de continuidad operativa tecnológica.** Preparar medidas para mantener o restablecer servicios esenciales ante interrupciones, definiendo dependencias, responsables y prioridades.

**1613. Gestión de recuperación ante desastres tecnológicos (DRP).** Establecer escenarios, procedimientos, responsables y pruebas de recuperación ante eventos graves que afecten infraestructura o información.

**1614. Gestión de respaldos y restauración de información.** Definir políticas de respaldo, protección, retención y pruebas de restauración; conservar evidencia de ejecuciones y resultados. Un respaldo no se considera válido hasta comprobar su recuperabilidad.

**1615. Gestión de capacidad y planificación de crecimiento tecnológico.** Medir demanda y utilización de recursos, identificar tendencias y planificar ampliaciones para sostener el crecimiento sin degradar el servicio.

**1616. Gestión de costos tecnológicos y optimización de recursos.** Medir costos de infraestructura y servicios, analizar consumo global y por cliente, identificar oportunidades de optimización y relacionar costos con ingresos y planes cuando corresponda. Medir consumo no genera por sí solo un cobro automático.

**1617. Gestión de proveedores de infraestructura y servicios tecnológicos.** Registrar proveedores, servicios, contratos, niveles de servicio, costos, dependencias, soporte, riesgos y desempeño. Diferenciar los proveedores de ROSLYNDER de los sistemas externos que pertenecen a los clientes.

**1618. Gestión de dependencia y portabilidad tecnológica.** Identificar dependencias de proveedores, plataformas y tecnologías, y evaluar alternativas de migración, exportación y sustitución. Las integraciones externas son opcionales y ROSLYNDER debe poder operar sin que el cliente disponga de un ERP.

**1619. Gestión de licencias y cumplimiento tecnológico.** Controlar licencias, condiciones de uso, vigencias, renovaciones y evidencias de cumplimiento de los componentes tecnológicos utilizados.

**1620. Gestión de arquitectura tecnológica y estándares de diseño.** Mantener principios, decisiones, patrones y estándares de arquitectura, registrando sus justificaciones, alcance y excepciones autorizadas.

**1621. Gestión de documentación y conocimiento técnico operativo.** Mantener documentación técnica y procedimientos operativos versionados, con responsables, fechas de revisión y acceso controlado.

**1622. Gestión de automatización de operaciones tecnológicas.** Identificar y controlar tareas automatizables, sus permisos, disparadores, resultados, errores y mecanismos de intervención o reversión.

**1623. Gestión de integración y entrega continua (CI/CD).** Controlar compilación, pruebas, validaciones y despliegues automatizados, con autorizaciones y trazabilidad entre cambios y versiones.

**1624. Gestión de calidad del software y deuda técnica.** Registrar defectos, estándares de calidad, mantenibilidad y deuda técnica; priorizar correcciones y evaluar sus riesgos e impacto.

**1625. Gestión de pruebas de seguridad tecnológica.** Planificar y documentar evaluaciones de seguridad, hallazgos, severidad, correcciones y verificaciones posteriores, sin asumir que una prueba garantiza seguridad absoluta.

**1626. Gestión de protección de datos en operaciones tecnológicas.** Aplicar controles de acceso, minimización, retención, eliminación o anonimización según las reglas aprobadas y obligaciones aplicables; registrar operaciones relevantes sobre datos.

**1627. Gestión de seguridad de la cadena de suministro de software.** Evaluar dependencias, bibliotecas, paquetes, herramientas y proveedores de software, sus versiones, vulnerabilidades y procedencia.

**1628. Gestión de identidad y acceso de personal técnico.** Asignar accesos individuales según funciones y mínimo privilegio, con altas, cambios, revisiones y revocaciones trazables.

**1629. Gestión de secretos y credenciales tecnológicas.** Proteger claves, tokens, contraseñas y credenciales de servicios; controlar almacenamiento, acceso, rotación y revocación, evitando su exposición en código o documentación pública.

**1630. Gestión de certificados digitales y cifrado tecnológico.** Controlar certificados, vigencias, renovaciones y configuración de cifrado para proteger comunicaciones y datos según su sensibilidad.

**1631. Gestión de seguridad de APIs e integraciones externas.** Proteger interfaces y conectores mediante autenticación, autorización, validación, límites, registro y gestión de errores. Cada integración requiere autorización y configuración; no debe acceder a datos fuera de su alcance.

**1632. Gestión de aislamiento y seguridad entre clientes (Multi-tenant).** Mantener separados los datos, perfiles, productos, publicaciones, inventarios, pedidos, configuraciones e integraciones de cada cliente. Aplicar controles en backend y consultas de datos, registrar intentos de acceso indebido y permitir supervisión administrativa solo según permisos. La información pública del marketplace se muestra conforme a sus reglas sin exponer datos privados.

**1633. Gestión de límites de consumo y cuotas por cliente.** Medir y limitar almacenamiento, imágenes y videos, transferencia, solicitudes API, publicaciones y procesos automatizados según las cuotas aplicables. Avisar al aproximarse a los límites y aplicar restricciones controladas ante excesos; superar una cuota no implica borrar información ni cobrar automáticamente.

### Criterios transversales y estado

- Los puntos 1601–1633 son decisiones y requisitos funcionales aprobados conceptualmente; no representan funcionalidades implementadas ni compromiso automático de MVP.
- Se distinguen los servicios y la infraestructura propios de ROSLYNDER, los sistemas externos que pertenecen a cada cliente (por ejemplo, ERP) y las integraciones opcionales entre ellos.
- ROSLYNDER debe seguir funcionando aunque un cliente no utilice ERP o no contrate integraciones. Toda conexión externa requiere autorización, alcance y controles de seguridad.
- El aislamiento entre clientes debe proteger la información privada sin impedir la visualización de contenido que cada usuario haya publicado como público.
- Medir consumo, asignar cuotas y notificar excesos no equivale a facturar automáticamente. No se elimina información por superar una cuota.
- Permanecen pendientes los parámetros, umbrales, períodos de retención, objetivos de recuperación, indicadores, permisos detallados, responsables, herramientas, proveedores y mecanismos técnicos que no hayan sido definidos expresamente.

**Fuente de aprobación:** conversaciones de análisis funcional ROSLYNDER y aprobaciones explícitas del usuario, 2026-12-26. GitHub es la fuente documental principal; Notion conserva el índice y la memoria compartida.


## Consolidación de gestión financiera y viabilidad empresarial — puntos 1919–1939 (2026-12-27)

**Fase:** análisis funcional. **Estado:** aprobados conceptualmente por el usuario; no implican que ROSLYNDER ya administre fondos, emita documentos tributarios, tenga seguros ni implemente estas capacidades en el MVP. **Fuente:** conversación de análisis funcional ROSLYNDER y aprobaciones explícitas del usuario, 2026-12-27.

### Presupuesto, sostenibilidad y operación financiera (1919–1928)

- **1919. Presupuesto y planificación de recursos empresariales.** Planificar gastos e inversiones por área, distinguir costos fijos/variables y gastos operativos/de capital, registrar propuestas y aprobaciones, responsables, valores estimados y reales, desviaciones y gastos extraordinarios. Amplía el punto 1873, que se limita a presupuestos tecnológicos.
- **1920. Sostenibilidad económica.** Evaluar ingresos, gastos, inversiones, rentabilidad, liquidez y crecimiento mediante escenarios; considerar reservas para contingencias y evitar compromisos que no tengan respaldo financiero suficiente.
- **1921. Flujo de caja empresarial.** Registrar y proyectar entradas y salidas, cuentas por cobrar y pagar y disponibilidad de efectivo. Diferenciar ganancias contables de dinero efectivamente disponible.
- **1922. Ingresos y fuentes de monetización.** Evaluar suscripciones, publicaciones pagadas, publicidad, promociones, comisiones si se adoptan y servicios adicionales. Distinguir ingresos propios de fondos de terceros; el modelo de monetización definitivo y su alcance en el MVP siguen pendientes.
- **1923. Costos operativos y rentabilidad por servicio.** Identificar costos fijos/variables y directos/indirectos por marketplace, multimedia, IA, soporte, seguridad, suscripciones y publicidad; relacionarlos con ingresos y optimizar sin debilitar controles esenciales.
- **1924. Cuentas por cobrar y pagar.** Registrar origen y respaldo, deudor/acreedor, vencimientos, pagos parciales, alertas y ajustes autorizados; prevenir duplicados y distinguir obligaciones propias de fondos de terceros.
- **1925. Conciliación financiera y bancaria.** Comparar registros internos con bancos, pasarelas y otros medios; detectar faltantes, duplicados y diferencias; documentar ajustes autorizados, evidencias y revisiones con segregación de funciones. Será especialmente relevante si se habilitan pagos y liquidaciones.
- **1926. Facturación y documentos tributarios.** Identificar operaciones sujetas a emisión o recepción de documentos, distinguir operaciones propias y fondos de terceros, gestionar emisión, validación, numeración, anulaciones, correcciones y conservación; evaluar futura integración con el SRI. La responsabilidad tributaria dependerá del modelo contractual y operativo.
- **1927. Obligaciones tributarias y cumplimiento fiscal.** Identificar obligaciones según forma jurídica, régimen y operaciones; contemplar calendario del SRI, IVA, impuesto a la renta, retenciones, facturación y registros. Distinguir obligaciones de ROSLYNDER y de vendedores; validar cambios con asesoría contable competente.
- **1928. Contabilidad y registros financieros.** Mantener registros respaldados de ingresos, gastos, activos, pasivos, patrimonio y resultados; separar recursos propios y de terceros; permitir correcciones auditables, estados financieros y acceso restringido a responsables y profesionales autorizados.

### Patrimonio, inversiones y control financiero (1929–1937)

- **1929. Patrimonio y activos empresariales.** Inventariar equipos, infraestructura, software, licencias, propiedad intelectual, recursos financieros y derechos; registrar titularidad, procedencia, costo, fecha, ubicación, estado y responsable, así como depreciación cuando corresponda, bajas y transferencias. Distinguir activos propios y de terceros; complementa el inventario tecnológico del punto 1801.
- **1930. Inversiones y proyectos de crecimiento.** Evaluar propuestas con objetivos, beneficios esperados, costos, recursos, riesgos, responsable y autorización; dar seguimiento a gasto y progreso y decidir continuidad, modificación o cancelación con resultados documentados.
- **1931. Riesgos financieros empresariales.** Identificar riesgos de liquidez, ingresos, costos, fraude, crédito, tributación, proveedores y expansión; evaluar probabilidad e impacto, asignar responsables y mitigaciones, definir límites y alertas y conservar riesgo residual e historial. Complementa los puntos 1797 y 1920.
- **1932. Control interno financiero.** Aplicar autorizaciones, segregación de funciones, registros, conciliaciones, auditorías, alertas y evidencias; distinguir solicitud, aprobación y ejecución, establecer límites y revisiones periódicas y detectar operaciones duplicadas o no autorizadas.
- **1933. Auditoría financiera empresarial.** Revisar periódicamente ingresos, gastos, bancos, facturación, contabilidad, autorizaciones y patrimonio; definir alcance, frecuencia y revisor independiente, conservar evidencias, hallazgos y recomendaciones y verificar correcciones. Un dashboard facilita el seguimiento, pero no sustituye la independencia de auditoría.
- **1934. Prevención y detección de fraude financiero.** Detectar patrones inusuales y riesgos como pagos no autorizados, devoluciones abusivas, manipulación de registros, suplantación, colusión, abuso interno, facturas falsas y cobros duplicados. Diferenciar alertas de fraude confirmado, investigar con evidencias y revisión humana antes de medidas graves, proteger a los afectados y documentar resultados y recuperaciones. Ejemplo: varias devoluciones atípicas generan una alerta para revisión, no una sanción automática.
- **1935. Protección de fondos y recursos financieros.** Identificar titularidad y separar recursos propios, fondos de terceros, fondos operativos y reservas; restringir operaciones, verificar pagos, transferencias y retiros, proteger credenciales, registrar movimientos y revisar disponibilidad y exposición. La custodia de fondos de terceros exige evaluar previamente las obligaciones legales y regulatorias aplicables en Ecuador; no se presume autorizada.
- **1936. Seguros y protección patrimonial empresarial.** Evaluar riesgos asegurables de equipos, infraestructura, responsabilidad civil, seguridad digital, personal y operaciones; comparar coberturas, exclusiones, costos y condiciones; controlar pólizas, vencimientos, incidentes y reclamaciones. El seguro no sustituye controles preventivos ni implica contratar pólizas desde el inicio.
- **1937. Reservas financieras y fondos de contingencia.** Definir reservas operativas, tecnológicas, de seguridad, legales/administrativas, de expansión y emergencia; establecer finalidad, criterios de monto, autorización, registro de aportes y retiros, disponibilidad, revisión y reposición. Una reserva no equivale a ganancia ni a presupuesto aprobado.

### Viabilidad de servicios y crecimiento (1938–1939)

- **1938. Rentabilidad y viabilidad de nuevos servicios.** Antes de incorporar servicios, funcionalidades comerciales o modelos de negocio, evaluar demanda, utilidad, inversión inicial, costos recurrentes, ingresos potenciales, riesgos y sostenibilidad. Comparar escenarios optimistas, moderados y desfavorables; definir criterios para aprobar, aplazar o descartar y medir resultados tras el lanzamiento.
- **1939. Evaluación económica del crecimiento empresarial.** Antes de ampliar operaciones, infraestructura, personal o presencia geográfica, evaluar costos y capacidad por usuarios, tecnología, soporte, operaciones y mercado; comparar escenarios, definir condiciones económicas para avanzar y supervisar resultados después de cada expansión. El aumento de usuarios por sí solo no justifica una expansión.

### Relaciones, límites y decisiones pendientes

- Los puntos 1919–1939 complementan, sin reemplazarlos, los puntos 1873 (presupuestos tecnológicos), 1923 (costos por servicio), 1797 y 1931 (riesgos), 1932–1933 (control y auditoría), así como las reglas de suscripciones, publicidad, reembolsos y proveedores ya documentadas en este archivo.
- El modelo de cobros, pagos, liquidaciones, custodia de fondos, comisiones, facturación, forma jurídica, régimen tributario, proveedores financieros y responsabilidades contractuales no queda decidido por esta aprobación. Requiere análisis funcional específico y validación legal/contable en Ecuador.
- Permanecen pendientes importes, umbrales, periodicidades, responsables nominales, cuentas y proveedores, políticas de autorización, criterios de conciliación, coberturas, objetivos de reservas, indicadores y procedimientos. No se deben inventar cifras ni activar cobros, custodia o compromisos financieros por el solo hecho de documentar estos requisitos.
- Estos puntos son decisiones funcionales aprobadas conceptualmente; no prueban implementación, cumplimiento legal ni inclusión automática en el MVP.

**Fuente:** conversación de análisis funcional ROSLYNDER y aprobaciones explícitas del usuario, 2026-12-27.


## Consolidación de desarrollo de servicios, innovación y crecimiento — puntos 1950–1956 (2026-12-27)

**Fase:** análisis funcional. **Estado:** aprobados conceptualmente por el usuario; no implican que los servicios estén desarrollados, contratados, disponibles ni incluidos automáticamente en el MVP. **Fuente:** conversación de análisis funcional ROSLYNDER y aprobaciones explícitas del usuario, 2026-12-27.

- **1950. Planificación y lanzamiento de nuevos productos y servicios.** Registrar propuesta y objetivos; evaluar demanda, costos, beneficios, riesgos y requisitos; asignar alcance, responsables y recursos; probar funcionalidad y seguridad; planificar lanzamiento gradual, supervisión y reversión ante problemas.
- **1951. Ciclo de vida de productos y servicios empresariales.** Gestionar cada oferta desde propuesta, evaluación y desarrollo hasta lanzamiento, operación, mejora y eventual retirada. Asignar responsables, registrar versiones y resultados, comunicar cambios y proteger datos, derechos, contratos y dependencias al retirar un servicio.
- **1952. Innovación y desarrollo de nuevos modelos de negocio.** Identificar necesidades y proponer nuevas fuentes de valor o ingresos, servicios digitales, alianzas y automatizaciones. Evaluar utilidad, demanda, costos, riesgos y sostenibilidad; validar en pruebas controladas y ampliar solo cuando existan evidencias suficientes.
- **1953. Alianzas estratégicas empresariales.** Identificar y evaluar aliados comerciales, tecnológicos, logísticos, financieros, institucionales o educativos. Definir beneficios, responsabilidades, contratos, privacidad, seguridad, costos, dependencias, indicadores, continuidad y terminación. Una alianza no concede control de ROSLYNDER ni acceso automático a datos o sistemas.
- **1954. Expansión comercial y territorial.** Evaluar crecimiento por ciudad, provincia, cobertura nacional y nuevas categorías según demanda, oferta, requisitos legales, costos y capacidad tecnológica y operativa. Utilizar pilotos, objetivos medibles y revisiones; no expandir si existen problemas críticos en la operación actual.
- **1955. Internacionalización empresarial.** Tratar cada país como un mercado independiente y evaluar demanda, competencia, legislación, protección de datos, obligaciones tributarias, monedas, idiomas, pagos, logística, soporte y aliados locales. Realizar pilotos y validaciones legales, fiscales y operativas antes de ofrecer operaciones internacionales.
- **1956. Competitividad empresarial.** Evaluar competidores directos e indirectos, propuestas de valor, precios, experiencia, tecnología, confianza, servicios e innovación. Identificar ventajas sostenibles y medir satisfacción, permanencia y resultados; evitar prácticas engañosas o perjudiciales. Competir no significa limitarse a reducir precios.

### Límites y pendientes

No se han aprobado nuevos precios, comisiones, modalidades de suscripción, proveedores, alianzas, países de expansión, inversiones ni fechas de lanzamiento. Cada iniciativa requiere evaluación funcional, económica, legal, de privacidad, seguridad y capacidad antes de comprometer recursos. Estos requisitos complementan los puntos 1938–1939 (viabilidad de servicios y evaluación económica del crecimiento), 1917–1918 (contratos y proveedores), y las reglas existentes de SaaS, suscripciones e integraciones.


## Consolidación de gestión económica, tarifas y posventa — puntos 1970–1977 (2026-12-27)

**Fase:** análisis funcional. **Estado:** aprobados conceptualmente por el usuario; no implican implementación, activación de cobros ni inclusión automática en el MVP. **Fuente:** conversación de análisis funcional ROSLYNDER y aprobaciones explícitas del usuario, 2026-12-27.

- **1970. Gestión de precios y estrategias de precios empresariales.** Definir cómo podrán administrarse precios de productos, servicios y ofertas comerciales, con vigencia, moneda, condiciones, descuentos y reglas de actualización. Distinguir precio del vendedor de cargos de ROSLYNDER, conservar el precio aceptado en cada operación y comunicar cambios con claridad. El modelo de precios definitivo permanece pendiente.
- **1971. Gestión de costos comerciales para compradores y vendedores.** Identificar costos que pueden afectar a cada parte: precio, entrega, retiro, embalaje, cargos de servicio y otros conceptos pertinentes. Mostrar al comprador los importes aplicables antes de confirmar y facilitar al vendedor el registro de costos propios. Distinguir valores reales, estimados y pendientes, sin asumir que ROSLYNDER conoce todos los costos externos.
- **1972. Gestión de márgenes comerciales y rentabilidad por operación.** Facilitar el análisis de margen bruto y neto y rentabilidad por producto, pedido y plataforma, diferenciando resultados del vendedor y de ROSLYNDER. Considerar costos de adquisición, costos fijos y variables, descuentos, devoluciones y gastos. Calcular con datos identificados y distinguir importes reales, estimados y pendientes; no contabilizar fondos de terceros como ingresos propios. Mantener trazabilidad de cálculos y ajustes.
- **1973. Gestión de comisiones y cargos por intermediación comercial.** Administrar la posibilidad de comisiones porcentuales, tarifas fijas o cargos por servicios, identificando quién los asume, su base de cálculo, reglas de redondeo, vigencia, excepciones y reembolsos. Informar condiciones antes de contratar y conservar la tarifa aplicada a cada operación. No se ha decidido que ROSLYNDER cobre comisiones ni se ha aprobado porcentaje o tarifa alguna.
- **1974. Gestión de liquidaciones económicas a vendedores.** Calcular y controlar valores que correspondan a vendedores cuando ROSLYNDER participe en cobros y pagos. Relacionar saldos con operaciones verificables, distinguir importes pendientes, aprobados, pagados y rechazados, aplicar solo deducciones informadas y autorizadas, gestionar fallos y conciliar movimientos. Diferenciar registro de liquidación, orden de pago y custodia de fondos; revisar requisitos regulatorios antes de custodiar o transferir fondos de terceros.
- **1975. Gestión de devoluciones, reembolsos y ajustes económicos.** Administrar solicitudes de devolución de productos, restitución de dinero, cancelaciones y correcciones de importes. Diferenciar devolución física y reembolso, relacionar ajustes con el pedido original, registrar motivos, evidencias y autorizaciones, considerar el estado de la liquidación y prevenir duplicados. Mantener trazabilidad y respetar derechos de compradores y vendedores.
- **1976. Gestión de garantías comerciales y posventa.** Registrar quién ofrece y responde por cada garantía, duración, cobertura y exclusiones; relacionarla con producto, vendedor y pedido. Permitir solicitudes posventa, evidencias, seguimiento y resolución. Diferenciar garantía, devolución y reembolso, y no atribuir a ROSLYNDER compromisos que no haya asumido.
- **1977. Gestión de reclamaciones y disputas comerciales.** Gestionar desacuerdos entre compradores y vendedores mediante casos vinculados a operaciones, motivos, evidencias, respuestas, plazos, revisión humana, resoluciones y posibles apelaciones. Evitar decisiones basadas en una sola versión, proteger información y conservar trazabilidad. El ciclo de reclamación es independiente del estado del pedido y del movimiento financiero.

### Límites, relaciones y pendientes

Estos requisitos complementan los puntos 1922–1928 (monetización, flujo y control financiero, facturación y contabilidad), 1935 (protección de fondos), 1675–1682 (condiciones comerciales, confianza y conflictos) y los procesos existentes de pedidos y soporte. Permanecen pendientes el modelo contractual, precios, comisiones, tarifas, proveedores de pago, medios de liquidación, plazos, políticas de devolución/garantía, responsables, permisos, contabilidad y validación legal/tributaria en Ecuador. Documentar estas capacidades no autoriza cobros, custodia de fondos ni transferencias y no demuestra cumplimiento legal.
