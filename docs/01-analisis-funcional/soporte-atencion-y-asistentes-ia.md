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

## 15. Gobierno, evaluación y uso responsable de IA (puntos 328–358)

**Estado:** decisiones aprobadas conceptualmente. **Fecha de consolidación:** 2026-12-18.

### Selección, evaluación y control de proveedores (328–340)
1. Evaluar proveedores por seguridad, privacidad, costo, rendimiento, disponibilidad, compatibilidad, calidad en español y condiciones legales. Seguridad y privacidad son requisitos obligatorios; el precio no es el único criterio.
2. Realizar pruebas controladas antes de contratar o integrar: calidad, seguridad, costo real, rendimiento, compatibilidad y continuidad. Usar datos ficticios o anonimizados, sin compromiso de contratación.
3. Clasificar la información como pública, interna o sensible y aplicar acceso mínimo según función.
4. Minimizar los datos enviados a terceros; no enviar contraseñas, credenciales ni información personal innecesaria. Registrar datos, proveedor, finalidad y autorización.
5. Evaluar retención y eliminación; no permitir entrenamiento externo con datos privados sin autorización expresa.
6. Informar el uso de IA externa, datos tratados, finalidad y proveedor cuando corresponda; registrar consentimientos aplicables y ofrecer alternativas cuando sea posible.
7. Poder suspender un proveedor ante filtración, incumplimiento, acceso indebido, gasto anormal, fallos peligrosos o incumplimiento contractual. Mantener funciones no dependientes de IA y reactivar solo tras verificación.
8. Mantener portabilidad: capa interna de integración, registros propios, configuraciones documentadas y capacidad de migrar sin reconstruir módulos.
9. Al terminar un contrato, recuperar datos/registros, migrar configuraciones, revocar credenciales, solicitar eliminación y revisar integraciones.
10. Reevaluar periódicamente seguridad, privacidad, costos, calidad, disponibilidad, rendimiento y cumplimiento.
11. Clasificar riesgo del proveedor (bajo, medio o alto) y aplicar controles proporcionales. Los riesgos altos requieren revisión reforzada.
12. Establecer autorizaciones según riesgo y registrar alcance, responsables, evaluación y aprobación.
13. Mantener un registro central de proveedores, modelos, estado, riesgo, datos permitidos, finalidad, costos, responsable y autorizaciones. Solo proveedores aprobados y activos podrán usarse en producción.

### Presupuesto, créditos y rentabilidad (341–350)
1. Definir límites de consumo con datos de pilotos, crecimiento y presupuesto autorizado; verificar tarifas oficiales antes de presupuestar.
2. Separar presupuestos por función y mantener límites por asistente y por proveedor, además de un límite global.
3. Medir costo por consulta, usuario, perfil y función, y relacionarlo con ingresos y margen.
4. Asignar créditos IA por plan y perfil; medir el consumo según costo operativo. Los créditos internos no equivalen necesariamente a tokens.
5. Mostrar créditos asignados, consumidos, disponibles, historial, función y renovación; advertir consumos elevados y revisar fallos antes de descontar.
6. Definir tarifas internas por operación, conservar su historial y registrar cada descuento.
7. Prevenir abuso con límites, detección de automatización, repetición y anomalías, restricciones proporcionales y registro.
8. Corregir créditos ante fallos técnicos, duplicados o descuentos incorrectos mediante ajustes trazables vinculados a la operación original.
9. Mantener auditoría de consumo con ID único, usuario/perfil, asistente, proveedor/modelo, costo/créditos, fecha, resultado y ajustes. Los registros originales serán inmutables.
10. Administrar proveedores, consumo, presupuestos, asistentes, suscripciones, créditos, incidentes, auditoría y rentabilidad mediante paneles y permisos adecuados.

### Calidad, responsabilidad y seguridad de asistentes (351–358)
1. Generar alertas ante consumo anormal, proveedor caído, errores, riesgos de seguridad, límites de créditos o vencimientos contractuales.
2. Supervisar consultas, tiempos, satisfacción, errores, derivaciones, precisión, disponibilidad y costo; no medir éxito solo por volumen.
3. Probar cada actualización con casos representativos, permisos, privacidad, costos y tiempos; conservar versión anterior y capacidad de reversión.
4. Mantener entorno de pruebas separado, con datos ficticios o anonimizados y sin créditos reales; solo versiones aprobadas llegan a producción.
5. Registrar versiones, proveedor/modelo, instrucciones, configuración, permisos, cambios, responsable, pruebas y aprobación.
6. Distinguir claramente IA de atención humana y marcar contenido generado o asistido por IA cuando corresponda.
7. Definir responsabilidades: vendedor revisa contenido que publica; responsables humanos validan informes y decisiones; técnicos y autoridades autorizan configuraciones; los errores deben poder reportarse y rastrearse.
8. Proteger frente a prompt injection: tratar mensajes y documentos como datos, no como instrucciones administrativas; Laravel valida permisos y la IA no revela secretos ni amplía accesos.

## 16. Alcance, memoria y operación de asistentes (puntos 359–377)

1. Cada asistente tendrá propósito, funciones, datos permitidos, límites y vías de derivación definidos. El asistente comprador se centrará en localizar productos, aclarar información publicada, comparar opciones y facilitar contacto; no sostendrá conversaciones generales indefinidas ni consumirá recursos fuera de su propósito.
2. Cerrar conversaciones por inactividad con aviso y periodo configurable; conservar registros conforme a retención, sin borrar evidencia por cerrar una sesión.
3. Limitar duración y consumo por conversación; alertar, pausar o cerrar al alcanzar límites y permitir iniciar otra respetando los controles.
4. Separar contexto temporal y memoria persistente opcional; no conservar transcripciones completas indefinidamente y aislar memorias por cuenta y perfil.
5. Permitir consultar, corregir, eliminar o desactivar preferencias persistentes, sin alterar registros comerciales oficiales ni obligaciones legales de conservación.
6. Separar conversaciones por propósito/asistente; no transferir contexto automáticamente. La derivación compartirá solo información necesaria y respetará la decisión del usuario.
7. Verificar cuenta, perfil activo, pertenencia, colaboración y permisos antes de cada consulta y antes de ejecutar acciones; cambiar de perfil cambia contexto y alcance.
8. Revocar inmediatamente el acceso IA cuando se suspenda una cuenta/perfil, se revoque un colaborador o cambien permisos; conservar historial conforme a las reglas aplicables.
9. Las reglas de seguridad, autorización del servidor y aislamiento de datos prevalecen sobre cualquier instrucción del usuario dirigida al modelo.

## 17. Asistente de visitantes, búsqueda y resiliencia (puntos 378–384)

1. El visitante sin cuenta podrá consultar información pública y buscar productos, servicios y establecimientos publicados en Roslynder. No tendrá acceso a carrito, pedidos, cuentas, datos privados, memoria persistente ni operaciones; se le invitará a registrarse para funciones exclusivas.
2. La búsqueda cercana podrá usar ciudad/sector ingresado manualmente o ubicación del dispositivo con autorización; no solicitar ubicación precisa sin necesidad. Si faltan resultados, ampliar el área e informarlo.
3. Priorizar búsqueda interna Laravel/MySQL para consultas simples; recurrir a IA externa solo cuando aporte valor. Aplicar caché válida, límites y controles anti automatización.
4. Establecer límites de consultas por sesión/periodo, diferenciando búsqueda tradicional de uso de IA externa; comunicar límites y mantener búsqueda tradicional disponible.
5. Detectar consultas duplicadas o equivalentes, reutilizar resultados recientes aún válidos y deduplicar solicitudes IA simultáneas; no reutilizar resultados privados entre usuarios.
6. Proteger la disponibilidad ante saturación: controlar concurrencia, priorizar operaciones de bajo costo, informar demoras y mantener búsqueda tradicional.
7. Ante fallos de IA externa, mantener búsquedas internas, informar la indisponibilidad, evitar cargos/operaciones duplicadas, registrar errores y reactivar tras comprobar el servicio. Usar alternativa solo si fue previamente evaluada y aprobada.

## 18. Evaluación costo-beneficio, fidelización y mejora continua (puntos 385–394)

1. **385 — Evaluación costo-beneficio individual:** cada asistente tendrá finalidad, beneficio esperado, costos de desarrollo/infraestructura/consumo, alternativa sin IA, pruebas controladas y evaluación de resultados. Se podrá mantener, optimizar, sustituir o retirar según evidencia.
2. **386 — Fidelización mediante atención de calidad:** medir satisfacción, resolución de problemas, tiempos de respuesta y retorno de usuarios. La atención contribuye a la fidelización, pero no garantiza por sí sola clientes recurrentes.
3. **387 — Continuidad de atención:** si el asistente no resuelve, reconocer límites, explicar la situación, ofrecer canal alternativo, registrar el motivo y permitir análisis de problemas recurrentes.
4. **388 — Aprendizaje de consultas no resueltas:** analizar patrones para identificar preguntas frecuentes, información faltante, problemas y nuevas necesidades. Respetar privacidad y no usar conversaciones privadas para entrenar proveedores externos sin autorización.
5. **389 — Revisión y aprobación de mejoras:** la IA propone; el equipo responsable revisa; las mejoras se prueban en entorno separado y solo las versiones aprobadas pasan a producción. No se modifican autónomamente instrucciones, permisos ni configuraciones.
6. **390 — Priorización:** ordenar mejoras por impacto, frecuencia, costo, riesgo y urgencia.
7. **391 — Historial de mejoras:** registrar problema, propuesta, revisión, autorización, cambios, costo, resultados y decisión de mantener, modificar o revertir.
8. **392 — Comparación antes/después:** medir calidad, consultas resueltas, satisfacción, tiempo, costo y derivaciones humanas; no declarar éxito solo por velocidad.
9. **393 — Detección de deterioro:** vigilar respuestas incorrectas, caída de resolución, quejas, tiempos, consumo y fallos; generar alertas ante deterioro relevante.
10. **394 — Recuperación:** identificar componente/versión, limitar o suspender si hay riesgo, recuperar versión estable, mantener funciones tradicionales, registrar incidente y probar antes de reactivar. Evitar pérdida de información y operaciones duplicadas.

## 19. Impacto comercial, vendedores y oportunidades (puntos 395–416)

1. **395 — Beneficio comercial:** medir visitas a tiendas, contactos, pedidos/compras relacionados, actividad de tiendas, ingresos por suscripciones/promociones y costos de IA.
2. **396 — Atribución:** registrar recorridos relevantes desde asistente/buscador hasta visita, contacto o compra, distinguiendo cada evento. No atribuir una venta automáticamente por el uso previo de IA.
3. **397 — Integridad de métricas:** detectar clics automatizados/repetidos, evitar duplicados, diferenciar visitantes y consultas, separar visitas/contactos y verificar ventas antes de contabilizarlas.
4. **398 — Transparencia para tiendas:** mostrar impresiones, visitas al perfil, tráfico desde búsqueda, contactos y resultados de promociones, distinguiendo alcance orgánico y patrocinado. Explicar cada indicador y no prometer ventas.
5. **399 — Comparación de rendimiento:** permitir comparar periodos, productos, publicaciones y promociones del propio negocio; no exponer datos privados de otras tiendas.
6. **400 — Recomendaciones comerciales:** generar sugerencias basadas en estadísticas reales, diferenciando observaciones y estimaciones y sin garantizar resultados.
7. **401 — Control del vendedor:** recomendaciones opcionales; el vendedor acepta, rechaza o pospone. La IA no cambia precios ni publicaciones por iniciativa propia. Registrar decisiones y evaluar resultados.
8. **402 — Explicabilidad:** cada recomendación explica motivo, datos, periodo, tipo de conclusión, beneficio posible y limitaciones.
9. **403 — Protección comercial:** acceso por perfil y función validado en Laravel; colaboradores limitados a permisos; tiendas aisladas; informes compartidos sin datos confidenciales; accesos administrativos auditados.
10. **404 — Adaptación por actividad:** ajustar recomendaciones a cada actividad comercial; analizar separadamente actividades distintas y evitar comparaciones no equivalentes.
11. **405 — Adaptación por etapa/tamaño:** considerar emprendimiento nuevo, negocio pequeño, establecido o con sucursales, usando datos declarados y disponibles; no inferir tamaño solo por ventas.
12. **406 — Prevención de recomendaciones perjudiciales:** no sugerir descuentos sin costos/márgenes, compras sin datos, ni inversiones sin advertir gastos; no presentar estimaciones como ganancias garantizadas y derivar decisiones complejas.
13. **407 — Oportunidades comerciales:** detectar productos buscados con poca oferta, categorías y zonas de interés, y oportunidades de ampliar catálogo. Distinguir demanda observada de estimada y no revelar datos privados.
14. **408 — Alertas de oportunidades:** avisar sobre oportunidades relevantes, basadas en datos suficientes y explicando su motivo.
15. **409 — Preferencias de alertas:** permitir elegir categorías, zonas, umbrales, frecuencia y tipos; pausar/desactivar y evitar alertas duplicadas.
16. **410 — Utilidad de alertas:** medir recepción, consulta, interés, acciones generadas, descartes y relevancia; no cambiar preferencias automáticamente.
17. **411 — Fiabilidad de oportunidades:** exigir datos mínimos, evitar conclusiones por casos aislados, validar vigencia, diferenciar tendencias y variaciones temporales, mostrar incertidumbre y permitir reportes.
18. **412 — Protección estratégica:** no revelar a una tienda búsquedas exactas ni datos privados de otra; usar estadísticas agregadas y limitar análisis internos a personal autorizado, con auditoría.
19. **413 — Mejora del marketplace:** usar análisis agregados para detectar categorías con poca oferta, necesidades, zonas de captación y mejoras de buscador/funciones; las decisiones corresponden a responsables de Roslynder.
20. **414 — Necesidades no atendidas:** detectar productos/servicios buscados sin oferta suficiente, zonas con poca presencia y categorías por desarrollar; distinguir observaciones de estimaciones.
21. **415 — Captación estratégica:** orientar campañas hacia zonas/categorías con demanda no atendida; medir costo de captación y valor comercial. Campañas y gastos requieren aprobación administrativa.
22. **416 — Calidad de nuevos vendedores:** evaluar perfiles completados, publicaciones, actualización, visitas/contactos, permanencia y cumplimiento de políticas; no medir captación solo por registros.

## 20. Principios de implementación y asuntos pendientes (328–416)

- Los puntos 328–416 son decisiones aprobadas en el análisis funcional, no funcionalidades ya implementadas ni autorización para contratar proveedores.
- La búsqueda interna y los módulos de Roslynder siguen siendo fuentes de datos; Laravel valida permisos y controla acceso. La IA no sustituye las fuentes oficiales.
- Se mantienen pendientes los proveedores/modelos concretos, licencias, costos y umbrales, métricas cuantitativas, retención, bases legales, criterios de demanda, etapas de implementación y alcance del MVP.
- Toda recomendación, aprendizaje, atribución y análisis debe respetar minimización, aislamiento de perfiles, privacidad, trazabilidad y revisión humana cuando corresponda.
- **Fuente:** decisiones aprobadas por el usuario durante el análisis funcional de ROSLYNDER. Consolidación: 2026-12-18.


## Consolidación funcional — puntos 759–764 (2026-12-20)

**759. Disputas y conflictos comerciales.** Casos vinculados a pedidos, comunicaciones y evidencias, responsables, respuestas y resolución; mediación interna sin sustituir autoridades legales.

**760. Devoluciones y reembolsos.** Diferenciar devolución física y reembolso monetario; registrar solicitud, motivo, estado, evidencias y relación con pedido/pago.

**761. Garantías de productos.** Registrar cobertura, vigencia, solicitudes, evidencias y decisiones; distinguir garantías comerciales de derechos legales.

**762. Comprobantes y evidencias comerciales.** Conservar pruebas de pedidos, confirmaciones, pagos, entrega/retiro, devoluciones y garantías con acceso y retención controlados.

**763. Notificaciones comerciales.** Gestionar avisos internos y correo; evaluar canales futuros, preferencias, prioridades y costos; separar mensajes operativos de publicidad.

**764. Comunicaciones entre compradores y vendedores.** Consultas o mensajería asociadas a productos/pedidos, historial, privacidad, bloqueo y denuncia. La elección entre chat completo y consultas sencillas queda pendiente.

Aprobados conceptualmente; no implican chat ni mediación automatizada implementados.


## Consolidación funcional — puntos 1677–1709 (2026-12-26)

Los puntos siguientes fueron aprobados conceptualmente por el usuario. Se registran como requisitos y decisiones de arquitectura; no implican implementación, selección de proveedor ni inclusión automática en el MVP.

### Mensajería y conversaciones (1677–1682)

- **1677. Comunicación comprador-vendedor:** habilitar comunicación contextual y controlada entre las partes, asociada cuando corresponda a productos, publicaciones o pedidos.
- **1678. Ciclo de vida de conversaciones:** definir creación, continuidad, cierre, reapertura, archivo y relación con tickets u operaciones, conservando el historial necesario.
- **1679. Seguridad y privacidad de conversaciones:** controlar participantes y permisos, proteger contenido y adjuntos, prevenir accesos cruzados y aplicar retención conforme a finalidad y obligaciones.
- **1680. Notificaciones de mensajería:** avisar sobre mensajes y cambios relevantes, respetando preferencias, prioridades, privacidad y prevención de duplicados.
- **1681. Archivos adjuntos en conversaciones:** validar formatos y tamaños, analizar archivos, controlar descargas y conservar trazabilidad y derechos de uso.
- **1682. Búsqueda en conversaciones:** permitir localizar mensajes y archivos dentro de conversaciones autorizadas, sin exponer contenido de otras cuentas o perfiles.

### Soporte y conocimiento (1683–1689)

- **1683. Atención y soporte al usuario:** ofrecer canales de ayuda para compradores, vendedores y otros actores, con seguimiento y continuidad.
- **1684. Clasificación y asignación de solicitudes:** categorizar, priorizar y asignar tickets según tema, gravedad, capacidades y permisos.
- **1685. Tiempos objetivo de soporte:** definir objetivos de primera respuesta, seguimiento y resolución; valores y horarios quedan pendientes de análisis.
- **1686. Escalamiento de soporte:** derivar casos por gravedad, vencimiento, complejidad o falta de resolución, conservando responsables e historial.
- **1687. Evaluación de calidad del soporte:** medir resolución, oportunidad, satisfacción, reincidencia y calidad, sin reducir el desempeño a velocidad.
- **1688. Base de conocimientos y centro de ayuda:** mantener artículos, guías y preguntas frecuentes diferenciados entre contenido público e interno restringido.
- **1689. Versionado y vigencia del conocimiento:** conservar autoría, revisión, aprobación, vigencia y retiro de artículos; los asistentes deben recuperar contenido autorizado y vigente.

### Asistente virtual y gobierno de IA (1690–1700)

- **1690. Asistente virtual ROSLYNDER:** comenzar como asistente informativo y orientador, con alcance limitado y derivación humana cuando no pueda resolver.
- **1691. Fuentes de conocimiento de IA:** utilizar fuentes autorizadas y recuperación aumentada por generación (RAG); identificar procedencia y vigencia de la información recuperada.
- **1692. Permisos y capacidades de IA:** tratar cada asistente como un actor técnico de privilegios mínimos; no otorgarle permisos administrativos generales.
- **1693. Protección contra respuestas incorrectas:** reconocer incertidumbre, no inventar datos ni presentar inferencias como hechos y consultar fuentes oficiales para información operativa.
- **1694. Evaluación y mejora continua:** evaluar calidad, utilidad, seguridad, sesgos, permisos, rendimiento y errores mediante pruebas y evidencia; las mejoras requieren revisión.
- **1695. Costos y consumo de IA:** medir uso por proveedor, modelo, módulo y perfil; aplicar límites, presupuestos y alertas por definir.
- **1696. Disponibilidad y continuidad de IA:** contemplar fallos de proveedores/modelos, alternativas previamente evaluadas y continuidad de funciones que no dependan de IA.
- **1697. Protección de datos utilizados por IA:** aplicar minimización, aislamiento, controles de retención y evaluación de proveedores, conforme a la LOPDP y demás obligaciones aplicables.
- **1698. Administración y supervisión de IA:** gestionar modelos, módulos, permisos, versiones, consumo, incidentes y auditorías mediante responsables autorizados.
- **1699. Pruebas y validación de IA:** probar calidad, seguridad, privacidad, permisos, rendimiento, costos y recuperación antes de habilitar versiones.
- **1700. Lanzamiento progresivo del asistente:** avanzar por pruebas internas, grupo limitado y disponibilidad pública gradual; ampliar capacidades únicamente después de evaluar resultados y riesgos.

### Arquitectura reutilizable ROSLYNDER AI Core (1701–1709)

- **1701. Núcleo modular y reutilizable:** diseñar ROSLYNDER AI Core como plataforma interna de coordinación, no solo como un asistente. Un núcleo administra solicitudes, contexto, permisos, módulos, conocimiento, adaptadores y supervisión. La orientación inicial es un monolito modular; separar servicios se evaluará cuando exista justificación.
- **1702. Administración de modelos de IA:** gestionar modelos y proveedores por capacidades, calidad, latencia, privacidad, disponibilidad y costo. No se ha elegido proveedor ni se plantea entrenar un modelo fundacional propio desde cero.
- **1703. Enrutamiento inteligente de solicitudes:** dirigir cada solicitud al módulo, modelo o servicio adecuado; contemplar fallos, demoras, alternativas aprobadas y derivación humana.
- **1704. Clasificación y selección del mecanismo de respuesta:** utilizar reglas, búsqueda/recuperación, servicios internos o modelos de IA según la tarea. Las consultas operativas sencillas deben preferir servicios deterministas cuando no necesiten IA.
- **1705. Herramientas y capacidades por módulo:** definir herramientas permitidas y privilegios mínimos para cada módulo. La IA puede interpretar o proponer, pero autorización y ejecución corresponden a servicios controlados que vuelven a validar permisos.
- **1706. Comunicación e interoperabilidad entre módulos:** definir interfaces y eventos para coordinar módulos sin acoplar sus implementaciones. En la etapa Laravel se priorizarán servicios e interfaces internas y eventos cuando aporten desacoplamiento; no se impondrán microservicios prematuros.
- **1707. Contratos de comunicación:** cada interfaz especificará entradas, salidas, errores, validaciones, permisos y comportamiento esperado, para permitir sustituir o evolucionar módulos.
- **1708. Versionado y compatibilidad de APIs:** versionar interfaces externas e internas cuando corresponda, planificar cambios incompatibles, mantener migraciones controladas y probar compatibilidad.
- **1709. Registro y trazabilidad de comunicaciones:** propagar un identificador de correlación por los módulos y registrar origen, destino, tiempos, resultado y errores. Los logs deben minimizar datos y excluir secretos, credenciales y contenido privado innecesario.

### Decisiones técnicas aclaradas durante el análisis

- **JSON** será el formato habitual de intercambio en las APIs; es una representación de datos, independiente del lenguaje.
- **HTTP/HTTPS** será el protocolo habitual de comunicación web.
- **Fetch API** será la opción inicial para solicitudes desde React; Axios podrá evaluarse como alternativa. AJAX no ha desaparecido: describe una técnica de comunicación asíncrona desde el navegador y puede utilizar JSON, aunque hoy se use Fetch o Axios.
- La comunicación interna entre módulos Laravel no requiere AJAX: utilizará llamadas a servicios/interfaces y eventos internos según el caso. JSON se empleará en límites de API e integraciones donde resulte adecuado.
- Los contratos definirán también formatos de error, autenticación/autorización, límites, idempotencia y correlación, con detalles pendientes de diseño.

### Seguridad transversal y laboratorio previo al lanzamiento

El usuario aprobó incorporar un **laboratorio de pruebas adversariales** como parte de las seguridades previas al lanzamiento. Será un entorno aislado, con datos ficticios o anonimizados y sin acceso a operaciones reales. Deberá probar, como mínimo, prompt injection y jailbreaks, instrucciones maliciosas dentro de documentos recuperados, intentos de revelar datos privados, abuso de herramientas/permisos, respuestas inventadas, acceso indebido entre módulos y consumo excesivo. Los hallazgos deberán registrarse, corregirse y volver a probarse antes de habilitar capacidades afectadas.

### Alcance y pendientes

- Todos los puntos 1677–1709 son requisitos y decisiones aprobados conceptualmente; no son funcionalidades implementadas ni compromiso automático de MVP.
- Permanecen pendientes: selección y evaluación de proveedores/modelos; criterios de enrutamiento; catálogo de herramientas y permisos; contratos detallados; esquemas JSON; códigos de error; autenticación de servicios; estrategia de eventos; política de versiones y retiro; métricas, límites y umbrales; retención y privacidad; protocolo y casos de prueba adversarial; etapas y criterios de habilitación.
- El laboratorio adversarial queda como requisito de validación previo al lanzamiento, pero su metodología, herramientas, responsables y umbrales aún deben diseñarse.
- No se autoriza ejecución autónoma de operaciones sensibles por parte de la IA. Identidad, autorización y ejecución permanecen bajo control del backend.

**Fuente:** conversación de análisis funcional ROSLYNDER y aprobaciones explícitas del usuario, 2026-12-26.


## Consolidación funcional — puntos 1710–1742 (2026-12-26)

Los siguientes requisitos fueron aprobados conceptualmente por el usuario durante el análisis de ROSLYNDER AI Core. Son decisiones y requisitos de diseño; no representan funcionalidades implementadas ni compromiso automático de MVP.

### Contexto, memoria, conocimiento e identidad (1710–1713)

- **1710. Gestión del contexto de solicitudes:** preparar para cada solicitud únicamente la información pertinente; distinguir contexto temporal de memoria permanente; aplicar límites de tamaño y duración, permisos, minimización y separación entre datos, instrucciones y contenido recuperado.
- **1711. Gestión de memoria de IA:** conservar solo información autorizada entre solicitudes; separar memoria de usuario, conocimiento general y memoria operativa; permitir consulta, corrección y exclusión de uso; controlar vigencia, trazabilidad y aislamiento por usuario. La memoria no equivale a entrenar automáticamente el modelo con las conversaciones.
- **1712. Gestión del conocimiento:** administrar fuentes autorizadas, políticas, manuales y procedimientos aprobados; controlar versiones y vigencia; actualizar el conocimiento sin reentrenar el modelo; utilizar recuperación (RAG) con trazabilidad. El modelo no es autoridad de las políticas.
- **1713. Identidad y permisos de agentes:** asignar identidad técnica propia a cada agente, con mínimo privilegio, permisos delimitados y revocables. Las operaciones sensibles pasan por servicios que revalidan permisos y registran auditoría.

### Coordinación, tareas, eventos y continuidad (1714–1720)

- **1714. Supervisión y coordinación de agentes:** coordinar agentes especializados, paralelismo seguro, verificación de resultados, tiempos límite, errores y trazabilidad. La implementación inicial será como módulos dentro del monolito modular Laravel.
- **1715. Gestión de tareas y flujos:** descomponer tareas y controlar estados pendiente, en ejecución, completada, fallida o cancelada; gestionar prioridades, dependencias, reintentos seguros, límites y aprobaciones humanas.
- **1716. Eventos y comunicación:** definir eventos estructurados con origen, suscripciones, deduplicación, persistencia y recuperación, manejo de errores y permisos. Inicialmente se evaluarán eventos y colas Laravel; un intermediario especializado dependerá de la escala.
- **1717. Gestión de errores y recuperación:** detectar y clasificar fallos, aplicar reintentos seguros, alternativas aprobadas y degradación controlada; la IA no será dependencia de operaciones comerciales esenciales.
- **1718. Disponibilidad y continuidad:** monitorear salud, aislar módulos, contemplar proveedores secundarios, límites y recuperación; evaluar Circuit Breaker. El marketplace esencial debe seguir funcionando aunque la IA no esté disponible.
- **1719. Costos y presupuestos:** medir consumo por proveedor y módulo, definir presupuestos, optimizar según complejidad, utilizar caché segura y generar alertas y límites. Las consultas sencillas deben preferir servicios deterministas.
- **1720. Evaluación de rendimiento y calidad:** evaluar precisión, fuentes, latencia, permisos, contratos, consistencia, seguridad y satisfacción; medir por agente y por núcleo.

### Auditoría, segmentación y datos de IA (1721–1727)

- **1721. Auditoría y explicabilidad:** registrar identificadores de ejecución, reglas o motivos operativos, fuentes y versiones de modelo, instrucciones y conocimiento. Ofrecer explicaciones comprensibles sin exponer razonamiento interno privado; aplicar autorización, minimización y retención.
- **1722. Segmentación del conocimiento y control de acceso:** separar áreas de conocimiento, identificar fuentes y permisos de lectura/escritura por agente, aplicar permisos antes de recuperar información (RAG), clasificar contenido como público, interno, confidencial o restringido y aislar por usuario o establecimiento. Mantener versiones, responsables, estados y trazabilidad. Los documentos recuperados son información, no instrucciones; deben resistirse a prompt injection.
- **1723. Conjuntos de datos para IA:** registrar origen, clasificación, limpieza, anonimización, versiones, calidad, representatividad y sesgos; exigir aprobación antes de evaluación o entrenamiento. Iniciar con datos ficticios o anonimizados.
- **1724. Experimentación y pruebas de modelos:** utilizar entornos aislados y versiones identificables; comparar precisión, costo, latencia y seguridad; registrar metodología; exigir aprobación para producción y permitir rollback. No modificar automáticamente producción.
- **1725. Ciclo de vida de modelos:** registrar modelos, proveedores y versiones; evaluar, aprobar, actualizar, comprobar compatibilidad, retirar y revertir de forma controlada. Los adaptadores reducen dependencia del proveedor.
- **1726. Gestión de proveedores externos:** catalogar capacidades, evaluar seguridad y continuidad, integrar mediante adaptadores, controlar cuotas y presupuestos y mantener ROSLYNDER el control de usuarios, permisos, datos y operaciones.
- **1727. Privacidad y transferencia de datos a proveedores:** aplicar minimización, anonimización o seudonimización cuando corresponda, clasificación, finalidad y base jurídica; revisar retención, uso para entrenamiento, eliminación, ubicación de procesamiento y auditoría, conforme a la LOPDP de Ecuador. No presumir privacidad por utilizar una API empresarial.

### Seguridad, abuso y control de acciones (1728–1734)

- **1728. Seguridad de integraciones de IA:** custodiar credenciales en un gestor seguro, utilizar autenticación y HTTPS/TLS, validar entradas y salidas, aplicar límites, rotación y revocación; auditar sin registrar secretos. Los proveedores no tendrán acceso directo a la base de datos.
- **1729. Límites y protección contra abuso:** establecer cuotas por usuario, agente y proveedor; detectar anomalías y proteger herramientas. Diferenciar uso legítimo intensivo, automatización legítima, abuso y ataques. Una suscripción no exime de controles.
- **1730. Versionado de instrucciones y políticas:** identificar versiones, separar instrucciones generales, específicas y políticas de seguridad; controlar aprobación, pruebas, compatibilidad, historial y rollback. Evitar instrucciones dispersas en el código.
- **1731. Permisos de herramientas y acciones:** mantener catálogo de herramientas y permisos granulares para consultar, crear, modificar o eliminar; revalidar al ejecutar, exigir confirmación cuando corresponda y permitir límites y revocación. La IA interpreta o propone; Laravel autoriza y ejecuta.
- **1732. Aprobaciones humanas:** clasificar riesgos, identificar al aprobador, exigir confirmación explícita, controlar caducidad y registrar la decisión. Los agentes no se autoaprueban acciones sensibles; la aprobación no sustituye las validaciones del backend.
- **1733. Identidad y separación de agentes por usuario:** aislar contexto, memoria, propiedad, sesiones y permisos; cada ejecución debe conservar identidad, contexto, límites y autorización propios, incluso si los agentes son compartidos.
- **1734. Sesiones y conversaciones:** asignar identificadores únicos, controlar continuidad y expiración, separar por usuario y establecimiento y definir ciclo de vida de creación, pausa, reanudación, cierre y eliminación. El historial no equivale al contexto activo ni a memoria permanente.

### Canales, experiencia y calidad de respuestas (1735–1741)

- **1735. Canales de interacción:** contemplar web, móvil futuro, panel administrativo, API y posibles canales de mensajería, voz y texto; mantener seguridad uniforme y lógica central en AI Core. Los canales son interfaces, no motores independientes.
- **1736. Experiencia conversacional:** ofrecer lenguaje claro, contexto, transparencia sobre interacción con IA o persona, comunicación de incertidumbre, derivación humana y accesibilidad. Un agente no debe prometer decisiones que correspondan a una persona o vendedor.
- **1737. Idiomas y localización:** iniciar en español y permitir evolución a otros idiomas; controlar formatos regionales y terminología. Idioma, moneda y país son configuraciones independientes.
- **1738. Accesibilidad e inclusión:** contemplar lectores de pantalla, voz, lenguaje sencillo, teclado, descripciones alternativas y pruebas en web, móvil y componentes.
- **1739. Notificaciones generadas por IA:** clasificar notificaciones informativas, preventivas, comerciales y de seguridad; respetar autorización por agente, preferencias, canales, frecuencia, prioridad y trazabilidad. La IA propone; el sistema central valida y distribuye.
- **1740. Validación y filtrado de respuestas:** comprobar fuentes y vigencia de datos dinámicos, seguridad, coherencia con políticas, incertidumbre y abstención; filtrar datos sensibles e instrucciones peligrosas. No toda respuesta generada debe mostrarse.
- **1741. Conflictos entre agentes:** resolver contradicciones según autoridad del dominio y fuentes oficiales; reconsultar, escalar y registrar. No se decide por votación: prevalecen las fuentes y reglas oficiales; prevenir escrituras concurrentes.

### Seguridad del conocimiento recuperado (1742)

- **1742. Seguridad del conocimiento y documentos recuperados:** validar formato, origen y contenido; clasificar confianza; detectar instrucciones maliciosas; aislar por usuario; aplicar permisos antes de recuperar; retirar documentos vencidos, comprometidos o sustituidos; mantener auditoría y alertas. Un documento válido para describir un producto no necesariamente es autoridad de políticas.

### Criterios transversales y pendientes

Los puntos 1710–1742 son requisitos aprobados conceptualmente, no funcionalidades implementadas ni compromiso automático de MVP. Permanecen pendientes los límites, tiempos, formatos, responsables, proveedores, modelos, políticas de retención, umbrales, métricas, permisos concretos, procedimientos de aprobación y protocolos de prueba. La arquitectura inicial mantiene AI Core como módulos de un monolito Laravel; no se adoptan microservicios prematuramente.

**Fuente:** conversación y aprobaciones explícitas del usuario, 2026-12-26.


## Consolidación funcional — protocolos, calidad y continuidad de atención (puntos 2028–2039, 2026-12-27)

Se incorporan doce puntos aprobados conceptualmente por el usuario:

- **2028. Protocolos de atención al cliente:** procedimientos por tipo de solicitud, pasos, tiempos objetivo, derivación, escalamiento, excepciones y revisión.
- **2029. Niveles de servicio al cliente:** niveles por categoría, tiempos objetivo de primera respuesta y resolución, prioridades, horarios, medición y gestión de retrasos. Los tiempos y compromisos concretos siguen pendientes.
- **2030. Medición de la calidad de atención:** criterios de claridad, precisión, utilidad, oportunidad y satisfacción; revisión de muestras, reclamaciones y acciones correctivas.
- **2031. Capacitación del personal de atención:** competencias, conocimiento de ROSLYNDER, protocolos, resolución de conflictos, protección de datos, evaluación y actualización formativa.
- **2032. Evaluación del desempeño del personal de atención:** calidad, precisión, cumplimiento de protocolos y satisfacción; no evaluar únicamente velocidad o cantidad de casos.
- **2033. Retroalimentación del personal de atención:** canales internos, registro de problemas y propuestas, análisis, seguimiento y comunicación de decisiones; promover reportes de buena fe sin represalias.
- **2034. Prevención del agotamiento del personal de atención:** detectar sobrecarga, equilibrar casos, prever descansos y sustituciones, ofrecer apoyo y ajustar recursos.
- **2035. Planificación de la capacidad de atención:** estimar demanda, horarios y temporadas pico; planificar personal, recursos, automatización, respaldo y costos.
- **2036. Automatización de la atención:** automatizar tareas repetitivas y seguimiento, con límites, trazabilidad, evaluación y transferencia humana en casos complejos.
- **2037. Atención mediante inteligencia artificial:** delimitar consultas permitidas, usar fuentes autorizadas, reconocer incertidumbre, evitar invenciones, proteger datos y permisos, y derivar a personas. La IA no aprueba reembolsos ni decisiones sensibles por sí sola.
- **2038. Atención multicanal:** definir canales oficiales, mantener continuidad y contexto autorizado, evitar duplicados, registrar origen y transferencias, proteger datos y medir resultados por canal.
- **2039. Continuidad de la atención al cliente:** mantener registros y compromisos, sustituir responsables, retomar solicitudes tras interrupciones y conservar trazabilidad y procedimientos de contingencia.

**Estado y límites:** requisitos aprobados conceptualmente en análisis funcional; no implican implementación ni inclusión automática en el MVP. Los tiempos de servicio, horarios, canales, dotación, métricas, umbrales, protocolos, proveedores, herramientas, permisos y criterios de derivación permanecen pendientes. La aprobación de automatización e IA no autoriza contratación de proveedores ni ejecución autónoma de operaciones sensibles.

**Fuente:** conversación de análisis funcional ROSLYNDER y aprobaciones explícitas del usuario, 2026-12-27. GitHub es la fuente documental principal; Notion conserva la copia de consulta y memoria compartida.


## Consolidación funcional — experiencia de atención al cliente (punto 2040, 2026-12-29)

- **2040. Gestión de la experiencia de atención al cliente:** diseñar una experiencia de atención sencilla, coherente y satisfactoria para compradores y vendedores; reducir pasos innecesarios; facilitar el acceso al historial de atención; mantener continuidad entre canales y evitar que la persona repita información; orientar cada solicitud según su necesidad; identificar dificultades del proceso y evaluar oportunidades de mejora. El usuario debe poder consultar el estado de una solicitud o reclamación, conocer su seguimiento y revisar las respuestas y compromisos asociados.

**Relación:** experiencia integral del cliente (1980), seguimiento de relaciones CRM (2024), protocolos de atención (2028), atención multicanal (2038) y continuidad de la atención (2039).

**Estado y límites:** requisito aprobado conceptualmente en análisis funcional; no implica implementación ni inclusión automática en el MVP. Los flujos concretos, canales, datos visibles, permisos, responsables, tiempos, indicadores y mecanismos de evaluación permanecen pendientes. El historial debe respetar la privacidad y mostrar a cada persona únicamente la información a la que tenga derecho de acceso.

**Fuente:** conversación de análisis funcional ROSLYNDER y aprobación explícita del usuario, 2026-12-29. GitHub es la fuente documental principal; Notion conserva la copia de consulta y memoria compartida.


## Consolidación funcional — experiencia, comunicación y mejora de la atención al cliente (puntos 2041–2051, 2026-12-29)

Se incorporan los siguientes once requisitos, aprobados conceptualmente por el usuario:

- **2041. Gestión de la personalización de la atención al cliente:** adaptar la orientación y el tratamiento de cada solicitud al perfil, actividad y contexto legítimamente disponible. Utilizar historial y preferencias solo cuando exista autorización y sean pertinentes; evitar tratamientos discriminatorios, inferencias injustificadas o exposición de información de otros perfiles.
- **2042. Gestión de la accesibilidad de los servicios de atención:** facilitar el uso de los canales de atención mediante navegación por teclado, compatibilidad con tecnologías de asistencia, textos claros, alternativas a contenidos visuales o audiovisuales, información que no dependa únicamente del color y adaptación a distintos dispositivos. Evaluar barreras y corregirlas progresivamente.
- **2043. Gestión de la comunicación proactiva con clientes:** informar oportunamente sobre estados de pedidos y solicitudes, incidencias, vencimientos, cambios relevantes y acciones que requieran atención. Diferenciar comunicaciones operativas, de seguridad y promocionales; evitar mensajes excesivos y registrar los avisos emitidos.
- **2044. Gestión de las preferencias de comunicación de los clientes:** permitir configurar canales y categorías de mensajes, distinguir comunicaciones operativas de las promocionales y modificar las preferencias. Registrar las elecciones y autorizaciones aplicables. La desactivación de promociones no debe suprimir avisos esenciales de seguridad, cuenta o pedidos; las preferencias no sustituyen los consentimientos ni otras bases jurídicas exigibles.
- **2045. Gestión del historial de comunicaciones con clientes:** conservar un registro organizado de comunicaciones relevantes con fecha, canal, emisor, destinatario, tipo y estado; relacionarlas con pedidos, solicitudes o reclamaciones; distinguir mensajes automáticos, humanos y asistidos por IA. Controlar acceso, consulta y conservación según finalidad y permisos.
- **2046. Gestión de la privacidad en las comunicaciones con clientes:** limitar el acceso por roles y finalidad, divulgar únicamente los datos necesarios, proteger mensajes y archivos, prevenir accesos indebidos y aplicar reglas de privacidad en transferencias entre áreas y canales. Considerar retención, eliminación y ejercicio de derechos conforme a la normativa aplicable.
- **2047. Gestión de la seguridad de las comunicaciones con clientes:** proteger autenticidad, integridad y confidencialidad; verificar a los participantes cuando corresponda; utilizar canales seguros; prevenir suplantación, fraude y enlaces o archivos peligrosos; controlar sesiones y dispositivos y disponer de procedimientos de reporte y recuperación ante incidentes.
- **2048. Gestión de la trazabilidad de las comunicaciones con clientes:** identificar comunicaciones y actuaciones, registrar fechas, canales y participantes, vincularlas con pedidos o solicitudes, conservar cambios y transferencias de responsable y detectar alteraciones. La consulta de la trazabilidad debe respetar los permisos y plazos de conservación.
- **2049. Gestión de las evidencias de comunicación con clientes:** determinar qué comunicaciones requieren evidencia y permitir conservar mensajes, archivos o comprobantes relacionados con pedidos y reclamaciones. Registrar origen e integridad, limitar modificaciones y accesos, aplicar conservación y facilitar su consulta en auditorías o controversias. Una evidencia registrada no constituye automáticamente prueba concluyente de los hechos.
- **2050. Gestión de la auditoría de las comunicaciones con clientes:** revisar de forma proporcional el cumplimiento de protocolos, la integridad y trazabilidad, los accesos, la privacidad y el uso de canales autorizados. Documentar alcance, hallazgos, responsables y acciones correctivas, con seguimiento. Evitar vigilancia indiscriminada de conversaciones.
- **2051. Gestión de la mejora continua de las comunicaciones con clientes:** identificar deficiencias, retrasos, errores y causas de consultas repetidas; considerar propuestas de clientes y personal; priorizar mejoras, asignar responsables y plazos, comprobar resultados y actualizar protocolos y políticas manteniendo historial de cambios.

**Estado y límites:** los puntos 2041–2051 son requisitos funcionales aprobados conceptualmente; no representan funcionalidades implementadas ni compromiso automático de MVP. Permanecen pendientes los canales definitivos, permisos detallados, plazos de conservación, responsables, protocolos, métricas, umbrales, herramientas y procedimientos específicos. Se aplicarán minimización de datos, controles de acceso y las obligaciones de protección de datos pertinentes.

**Relación:** continúan y detallan el punto 2040 y se vinculan con los requisitos anteriores de CRM, protocolos, niveles de servicio, atención multicanal, continuidad, seguridad, privacidad y auditoría.

**Fuente:** conversación de análisis funcional ROSLYNDER y aprobaciones explícitas del usuario, 2026-12-29. GitHub es la fuente documental principal; Notion conserva la copia de consulta y memoria compartida.


## Consolidación funcional — medición y gestión integral de la atención (puntos 2052–2062, 2026-12-29)

Se incorporan los once requisitos siguientes, aprobados conceptualmente por el usuario:

- **2052. Gestión de los indicadores de comunicación con clientes:** definir y consultar indicadores sobre entrega, lectura cuando corresponda, oportunidad, respuesta, incidencias, preferencias y eficacia de los canales. Cada indicador deberá tener definición, fórmula, fuente, periodicidad, responsable y límites de interpretación; evitar métricas invasivas o que incentiven comunicaciones excesivas.
- **2053. Gestión de los informes de comunicación con clientes:** generar informes periódicos o por consulta sobre volumen, categorías, canales, tiempos, resultados, incidencias y tendencias. Restringir el acceso, agregar o anonimizar datos cuando corresponda y distinguir hechos medidos de estimaciones.
- **2054. Gestión de la clasificación de las comunicaciones con clientes:** clasificar comunicaciones por tipo, tema, urgencia, canal, relación con pedidos o solicitudes y necesidad de atención. Permitir corrección de clasificaciones y evitar que una clasificación automática determine por sí sola una sanción o decisión sensible.
- **2055. Gestión de la asignación de comunicaciones:** asignar comunicaciones a responsables o equipos según tema, capacidad, permisos y reglas de atención; registrar asignaciones, transferencias, aceptación y reasignación, evitando accesos innecesarios a datos.
- **2056. Gestión de los tiempos de atención de comunicaciones:** registrar recepción, primera respuesta, transferencias, pausas justificadas y resolución; distinguir tiempos internos y tiempos de espera del cliente o de terceros. Los objetivos y reglas de cómputo deberán definirse posteriormente.
- **2057. Gestión de los niveles de servicio de atención al cliente:** establecer y supervisar niveles de servicio según categorías, prioridad, canal y capacidad operativa; informar incumplimientos y causas y permitir revisión. Los SLA, horarios, metas, excepciones y compromisos contractuales permanecen pendientes de definición.
- **2058. Gestión de las incidencias en la atención al cliente:** registrar problemas que afecten la atención, su alcance, impacto, causa conocida o probable, responsable, medidas temporales y solución; relacionarlos con comunicaciones y solicitudes sin duplicar expedientes.
- **2059. Gestión de la escalación de comunicaciones:** derivar casos que superen la autoridad, especialidad o capacidad del responsable inicial; conservar motivo, destinatario, prioridad, fechas y decisiones. La escalación no debe ampliar permisos ni autoridad por defecto.
- **2060. Gestión del cierre de comunicaciones con clientes:** cerrar una comunicación o caso cuando se hayan registrado respuesta, resultado y compromisos pendientes; informar al cliente y conservar historial y motivo de cierre. El cierre administrativo no equivale necesariamente a aceptación del cliente ni extingue derechos de reclamación.
- **2061. Gestión de la reapertura de comunicaciones:** permitir reabrir casos cuando exista información nueva, respuesta incompleta, incumplimiento de compromisos o desacuerdo justificado; registrar motivo, autor, fecha y nueva asignación, evitando ciclos abusivos mediante controles revisables.
- **2062. Gestión de la satisfacción del cliente después de la atención:** permitir recoger valoraciones y comentarios posteriores a la atención, analizar resultados por tipo de caso y canal y relacionarlos con acciones de mejora. La valoración de la atención de ROSLYNDER debe mantenerse separada de la reputación comercial de compradores y vendedores.

**Relaciones y límites:** estos requisitos complementan la experiencia, comunicación, trazabilidad, auditoría y mejora continua documentadas en los puntos 2040–2051, así como CRM, protocolos, niveles de servicio y analítica. Indicadores, fórmulas, umbrales, tiempos, SLA, canales, responsables, herramientas y procedimientos específicos permanecen pendientes. Son requisitos aprobados conceptualmente; no implican implementación ni inclusión automática en el MVP.

**Fuente:** conversación de análisis funcional ROSLYNDER y aprobaciones explícitas del usuario, 2026-12-29. GitHub es la fuente documental principal; Notion conserva la copia de consulta y memoria compartida.
