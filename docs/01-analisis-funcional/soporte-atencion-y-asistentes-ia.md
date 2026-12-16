# Soporte, atención al cliente y asistentes de inteligencia artificial

## Estado y alcance

- **Fase:** análisis funcional.
- **Estado:** decisiones aprobadas por el usuario; capacidades de IA planteadas principalmente para etapas futuras.
- **Fecha de consolidación:** 2026-12-14.
- **Fuente:** conversaciones de análisis funcional de ROSLYNDER, puntos 253–270.
- **Alcance:** define servicios de soporte, ayuda y capacidades asistidas por IA, además de reglas de integración, consumo, privacidad y auditoría. No selecciona proveedor, modelo, precios, infraestructura ni fecha de implementación.

## 1. Centro de soporte y ayuda (puntos 253–254)

1. ROSLYNDER tendrá un centro de soporte integrado para compradores, vendedores y administradores.
2. Las solicitudes se gestionarán mediante tickets con identificador único, categoría, gravedad, responsable, estado, comunicaciones e historial.
3. El centro podrá incluir seguimiento de solicitudes y encuestas de satisfacción.
4. ROSLYNDER tendrá un centro de ayuda público con artículos, guías y preguntas frecuentes sobre registro, verificación, publicaciones, pedidos, reservas, planes y solución de problemas.
5. La base de conocimientos interna (procedimientos técnicos, seguridad e investigaciones) permanecerá separada del centro de ayuda público.

## 2. Chat de atención al cliente (punto 255)

1. Se contempla un chat integrado para facilitar la comunicación entre usuarios y soporte.
2. Podrá ofrecer respuestas automatizadas a consultas frecuentes y transferir la conversación a un agente humano.
3. Las conversaciones conservarán historial y podrán asociarse a un ticket.
4. Se identificará al usuario y la solicitud según los permisos y datos necesarios, protegiendo información personal y confidencial.
5. La automatización no podrá autorizar reembolsos, modificar permisos ni ejecutar decisiones administrativas sensibles por sí sola.

## 3. Asistentes inteligentes (puntos 256–260)

1. Se contempla un asistente virtual general para orientar a compradores y vendedores, buscar productos mediante lenguaje natural, explicar funciones y estadísticas, guiar pedidos y suscripciones y recomendar artículos de ayuda.
2. El asistente general respetará los permisos de cada usuario, distinguirá información confirmada de recomendaciones y permitirá solicitar atención humana.
3. Se contempla un asistente especializado para vendedores que analice ventas, rotación, ingresos, costos, márgenes, tendencias, inventario y publicaciones, y genere informes y recomendaciones.
4. Se contempla un asistente para la administración de ROSLYNDER que analice crecimiento, operaciones, costos, suscripciones, indicadores y señales de seguridad, y prepare informes.
5. Se contempla un asistente de análisis financiero para ROSLYNDER y, con aislamiento de datos, para negocios: ingresos, gastos, márgenes, rentabilidad, flujo de caja, cuentas por cobrar/pagar y comparativas.
6. Se contempla un asistente de inventario y abastecimiento que detecte riesgo de agotamiento o exceso, analice rotación, estime reposición y examine compras/proveedores.
7. Los asistentes apoyan decisiones; no son administradores autónomos. No cambiarán precios, existencias, presupuestos, campañas ni datos financieros, ni realizarán cobros, transferencias, compromisos, sanciones o reembolsos sin autorización explícita y controles aplicables.
8. Las proyecciones y recomendaciones se identificarán como estimaciones, no como resultados garantizados. Cada asistente accederá solo a los datos necesarios para su función.

## 4. Proveedores y arquitectura de IA (punto 261)

1. ROSLYNDER podrá consumir servicios de IA de proveedores externos mediante API, utilizar modelos propios alojados en infraestructura administrada o combinar ambos enfoques.
2. La estrategia inicial considerada es consumir servicios mediante API y evolucionar, si conviene, hacia un modelo híbrido. Esta es una orientación de arquitectura, no una selección de proveedor ni una contratación aprobada.
3. Se mantendrá una capa propia de integración en Laravel para desacoplar los asistentes de los proveedores y modelos concretos.
4. La capa permitirá cambiar, combinar o sustituir modelos sin reconstruir los asistentes, y comparar calidad, velocidad, privacidad y costos.
5. Un mismo proveedor podría atender varios asistentes, con instrucciones, herramientas y permisos distintos. No se requiere contratar un proveedor independiente por cada asistente.
6. Laravel controlará las solicitudes, permisos, datos enviados, credenciales, límites y respuestas. Los proveedores no tendrán acceso directo e ilimitado a la base de datos.

## 5. Consumo, costos y créditos de IA (puntos 262–268)

1. ROSLYNDER medirá el consumo y costo por proveedor, asistente y perfil comercial; establecerá presupuestos, límites y alertas, e identificará solicitudes costosas o consumos inusuales.
2. El uso de IA será un recurso independiente dentro del modelo SaaS. Los planes podrán incluir capacidades y límites diferentes.
3. Se contempla asignar créditos de IA por plan y perfil comercial, con cantidades y equivalencias por definir. La equivalencia no será necesariamente una solicitud: dependerá del consumo real de cada operación/modelo.
4. Una cuenta que administre varios perfiles autorizados podrá consultar un resumen consolidado, pero cada perfil conservará saldo, presupuesto, historial y gastos separados.
5. Los créditos incluidos en un plan se renovarán por período y no se acumularán indefinidamente. Los paquetes adicionales comprados se registrarán por separado, con condiciones de vencimiento y devolución informadas antes de la compra.
6. Los cambios de plan ajustarán los créditos incluidos desde la fecha efectiva del cambio. No se harán compras automáticas de créditos sin autorización expresa.
7. El panel mostrará consumo por asistente, actividad, fecha, créditos utilizados, saldo, período y costo estimado cuando sea posible. No revelará información interna confidencial del proveedor ni datos de otros negocios.
8. El titular o los usuarios autorizados podrán configurar límites por asistente y período. Al alcanzar el límite, se bloquearán nuevas solicitudes de ese asistente y se notificará; otros asistentes podrán continuar si tienen saldo y presupuesto.
9. Cada solicitud tendrá identificador único y controles contra envíos duplicados. Se verificará si el proveedor procesó la solicitud antes de reintentar ante fallos de comunicación.
10. Los consumos podrán quedar pendientes, confirmados, fallidos o en revisión. Se registrará el costo comunicado por el proveedor y existirá un mecanismo para reclamar y corregir consumos incorrectos.
11. Si no se puede determinar si el proveedor procesó la solicitud, el consumo queda pendiente de conciliación; no se descuenta definitivamente sin verificación.

## 6. Privacidad y uso de datos por proveedores (punto 269)

1. Se aplicará minimización de datos: no enviar contraseñas, tokens, credenciales ni información personal o financiera que no sea necesaria.
2. Los datos de cada perfil comercial permanecerán aislados. Las solicitudes solo incluirán la información necesaria para la finalidad autorizada.
3. Antes de utilizar un proveedor se evaluarán sus políticas de tratamiento, retención, entrenamiento con datos enviados, seguridad y condiciones contractuales.
4. Se registrará qué información se comparte, con qué proveedor y para qué finalidad, conforme a la política de privacidad y obligaciones aplicables.
5. No se concederá al proveedor acceso directo e ilimitado a la base de datos. La capa de Laravel prepara y controla los datos enviados.

## 7. Auditoría de asistentes IA (punto 270)

1. Registrar qué asistente atendió la solicitud, usuario solicitante, perfil comercial, fecha, información o categorías de datos consultadas, resultado producido, herramientas utilizadas y créditos consumidos.
2. Registrar si el usuario autorizó una acción posterior y el resultado de esa acción.
3. Proteger los registros de auditoría y limitar su acceso. Evitar almacenar secretos o información sensible innecesaria en logs.
4. La trazabilidad permitirá investigar errores, usos indebidos, consumo incorrecto y cumplimiento de permisos.

## 8. Pendientes de definición

- Proveedor o proveedores, modelos y modalidad contractual.
- Política de selección de modelos por función y evaluación periódica.
- Precios, equivalencias de créditos, cantidades por plan y límites.
- Períodos de renovación, vencimiento y condiciones de paquetes adicionales.
- Presupuestos y alertas cuantitativas por perfil/asistente.
- Política de retención y eliminación de solicitudes y registros.
- Consentimientos, avisos y bases legales aplicables al tratamiento por terceros.
- Herramientas permitidas a cada asistente y flujo de autorización humana.
- Priorización y etapas de implementación. Las capacidades de IA se consideran futuras; su aprobación funcional no implica que todas formen parte del MVP.

## 9. Trazabilidad

Decisiones aprobadas por el usuario en conversaciones de análisis funcional, puntos 253–270. Consolidación: 2026-12-14. Este documento registra alcance funcional y controles; no representa contratación de servicios, elección de proveedor ni diseño técnico definitivo.


## 10. Centro de ayuda y aprendizaje con IA (311–319)

1. El centro de ayuda incluirá tutoriales, preguntas frecuentes, guías para compradores, vendedores y colaboradores, buenas prácticas, prevención de fraude y seguridad, y políticas. Se organizará por categoría/perfil, será buscable y tendrá control de versiones. Se separará el contenido público de la documentación interna restringida.
2. El asistente del centro de ayuda responderá en lenguaje natural, buscará guías y FAQ, explicará procesos de compradores/vendedores y buenas prácticas, citará sus fuentes, reconocerá incertidumbre y derivará consultas complejas a atención humana. No resolverá disputas, impondrá sanciones, modificará administración ni tomará decisiones administrativas autónomas.
3. La memoria contextual del asistente se limitará al contexto necesario de la conversación actual; no conservará indefinidamente transcripciones completas. Se aplicarán minimización, privacidad, reglas de retención y aislamiento de cuentas/perfiles. El usuario podrá conocer las reglas de memoria.
4. La personalización podrá adaptar idioma, nivel de detalle, orientación básica/avanzada, preferencias de comunicación y formato. No podrá modificar políticas, permisos ni decisiones administrativas y respetará el aislamiento entre perfiles.
5. Disponibilidad según actor:
   - Visitante: información general de ROSLYNDER.
   - Comprador: compras, pedidos y reclamaciones.
   - Vendedor: publicaciones, ventas y gestión comercial.
   - Colaborador: funciones del perfil para el que tenga autorización.
   - Administrador: documentación operativa y administrativa autorizada.
   Los permisos se comprobarán en el servidor, no solo mediante instrucciones al modelo. Las consultas sensibles podrán derivarse a una persona.
6. Integración inicial de solo lectura con productos, publicaciones, pedidos/reservas, inventario, ventas, clientes, perfiles y soporte. El backend verificará permisos y aislamiento. Cualquier cambio requerirá autorización explícita; las acciones sensibles tendrán controles adicionales y auditoría.
7. La IA podrá preparar borradores de publicaciones, pedidos, ajustes de inventario, informes de ventas y fichas de productos. Flujo: solicitud → preparación → revisión/corrección del usuario → autorización explícita → ejecución del sistema y registro. Se verificarán permisos nuevamente al ejecutar y se evitarán duplicados.
8. La IA podrá recomendar reposición, detectar baja rotación, oportunidades comerciales, mejoras de publicaciones, patrones de clientes e inconsistencias. Mostrará razones e incertidumbre, no cambiará datos automáticamente y permitirá aceptar, rechazar o posponer.
9. Las recomendaciones tendrán estados de evaluación: aceptada, rechazada, pospuesta o aplicada parcialmente. Se registrarán recomendación, usuario, fecha, estado y cambios si se aplicó; posteriormente podrá evaluarse el resultado. Los comentarios podrán ayudar a mejorar el asistente, sujetos a privacidad.

## 11. Medición del impacto y aprendizaje (320–323)

1. ROSLYNDER medirá el impacto de recomendaciones aplicadas comparando situación inicial y resultados posteriores. Indicadores posibles: productos agotados, rotación, ventas, publicaciones incompletas, tiempos de atención e inconsistencias.
2. La medición considerará factores externos y no atribuirá automáticamente a la IA toda mejora o deterioro.
3. Cada negocio podrá comparar sus propios resultados. ROSLYNDER podrá producir estadísticas generales agregadas y anónimas, sin revelar ventas, costos, clientes, inventario ni información que permita identificar indirectamente a otro negocio.
4. Los resultados y evaluaciones podrán utilizarse para mejorar asistentes bajo controles de autorización, anonimización, minimización y aislamiento. No se usarán datos privados de un negocio para beneficiar a otro ni se enviarán a entrenamiento externo sin autorización.
5. Se evaluarán periódicamente precisión, utilidad, errores, sesgos, seguridad, cumplimiento de permisos, rendimiento, disponibilidad y costos.
6. Ante problemas relevantes se podrá corregir, limitar o desactivar una función hasta verificar la solución.

## 12. Versionado, aprobación y continuidad de IA (324–327)

1. Cada asistente conservará historial de versiones: identificador, fecha, proveedor/modelo, instrucciones, configuración, permisos, funciones, cambios, motivo, responsable y resultados de pruebas.
2. Las respuestas y operaciones relevantes podrán asociarse a la versión que intervino. Se podrán revertir versiones problemáticas.
3. Las actualizaciones tendrán niveles:
   - **Menor:** correcciones y ajustes sin impacto en permisos; revisión técnica.
   - **Importante:** cambios de comportamiento o funciones; pruebas y aprobación autorizada.
   - **Crítico:** seguridad, privacidad, permisos o acciones sensibles; autorización reforzada y auditoría.
4. Se mantendrá una capa propia de integración para sustituir o combinar proveedores/modelos sin rediseñar los módulos. Se compararán calidad, rendimiento, privacidad y costos. Ningún proveedor tendrá acceso directo e ilimitado a la base de datos.
5. Si un proveedor falla, ROSLYNDER intentará usar otro proveedor compatible cuando sea viable; informará si no existe alternativa; mantendrá disponibles funciones no dependientes de IA y evitará duplicar operaciones durante reintentos. Se registrarán fallo, recuperación y resultado.

## 13. Pendientes de definición

- Estructura, responsables y alcance del centro de ayuda.
- Políticas de retención y memoria contextual.
- Proveedores, modelos y estrategia de sustitución/fallback.
- Métricas, umbrales y frecuencia de evaluación de asistentes.
- Método estadístico para atribuir impacto de recomendaciones.
- Datos que podrán usarse en aprendizaje y forma de autorización.
- Procedimiento de pruebas, aprobación y reversión de versiones.
- Objetivos de disponibilidad y comportamiento ante fallos de proveedores.
- Alcance por etapas; la aprobación funcional no implica que todas las funciones de IA pertenezcan al MVP.

## 14. Trazabilidad

Puntos 253–270 consolidados el 2026-12-14. Puntos 311–327 aprobados y consolidados el 2026-12-15. Los puntos 271–310 se documentan en archivos funcionales separados. La aprobación funcional no implica selección/contratación de proveedores ni implementación inmediata.
