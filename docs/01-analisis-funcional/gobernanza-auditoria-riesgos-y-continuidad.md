# Gobernanza, auditoría, riesgos y continuidad operativa

## Estado y alcance

- **Fase:** análisis funcional.
- **Estado:** decisiones aprobadas por el usuario.
- **Fecha de consolidación:** 2026-12-21.
- **Puntos documentados:** 204–252, 701–703, 751–755 y 765–778.
- **Fuente:** conversaciones de análisis funcional de ROSLYNDER y PDF «Recuperación (1).pdf» (puntos 751–755).
- **Alcance:** reglas de gobierno, auditoría, riesgos, continuidad y niveles de servicio. No define todavía arquitectura técnica definitiva, herramientas, contratos, responsables nominales ni métricas cuantitativas.

## 1. Auditoría y control administrativo (puntos 204–211)

1. Registrar acciones administrativas relevantes: identidad, acción y elemento afectados, fecha/hora, motivo, resultado y valores anteriores/nuevos cuando aplique. Registrar también intentos fallidos relevantes.
2. Proteger los registros contra alteración o eliminación por las personas auditadas. Las consultas y exportaciones de logs también quedan auditadas.
3. Registrar accesos a información sensible: quién consultó, tipo de información, fecha/hora, acción, motivo y resultado. Separar permisos de lectura y modificación.
4. Detectar patrones de acceso inusuales y activar alertas, autenticación adicional, limitación temporal o investigación según riesgo. Una anomalía no demuestra por sí sola una conducta maliciosa.
5. Separar las funciones de ejecución, autorización y revisión. Una persona puede asumir varios roles inicialmente, pero las operaciones sensibles deben conservar trazabilidad y controles compensatorios.
6. Las operaciones críticas podrán requerir doble autorización de dos responsables distintos. Nadie aprueba dos veces la misma operación; el alcance y los umbrales concretos quedan pendientes.
7. Un modo de emergencia permite a responsables autorizados aplicar medidas urgentes de contención, limitadas a lo necesario, con justificación, duración, registro, notificación y revisión independiente posterior.
8. La recuperación de acceso administrativo de emergencia exige verificar identidad y autoridad, recuperar credenciales, revocar sesiones comprometidas, registrar el proceso y revisarlo posteriormente. No se admite una cuenta secreta ni una puerta trasera.
9. Evitar concentración de privilegios separando permisos administrativos, financieros y de seguridad; restringir combinaciones incompatibles, impedir autoautorizaciones y auditar excepciones.

## 2. Gestión de permisos y evidencias (puntos 212–229)

1. Revisar periódicamente los permisos para detectar accesos innecesarios o incompatibles, especialmente ante cambios de función o salida de personal; revocar lo que ya no corresponda y conservar evidencia de la revisión.
2. Los accesos temporales tendrán alcance, inicio y vencimiento definidos, desactivación automática, posibilidad de revocación anticipada, notificación y auditoría. No se convierten en permanentes automáticamente.
3. Las auditorías internas o externas podrán disponer de acceso de solo lectura, delimitado y temporal. Consultas y exportaciones quedarán registradas y el acceso será revocable.
4. Los expedientes de auditoría conservarán informes, evidencias originales, hallazgos, recomendaciones, respuestas, acciones, fechas y versiones. Las correcciones no sobrescriben la evidencia original.
5. Cada hallazgo podrá generar un plan de acción correctiva con descripción, responsable, prioridad, fecha objetivo, estado, evidencia y verificación de eficacia. Cerrar una tarea no demuestra por sí solo que el problema esté resuelto.
6. Las acciones preventivas se registran por riesgo, medida, responsable, prioridad, fecha, estado, evidencia y eficacia; reducen el riesgo, pero no lo eliminan.
7. Los indicadores de auditoría contemplan auditorías pendientes/realizadas, hallazgos, acciones vencidas, prevención implementada, tiempos, recurrencia y eficacia.
8. Se mantendrá un programa anual de auditorías con áreas, objetivos, alcance, frecuencia, responsables, recursos y estado. Podrán realizarse auditorías extraordinarias ante incidentes o riesgos.
9. La asignación de auditores debe preservar independencia: nadie audita exclusivamente su propio trabajo. Los conflictos de interés y excepciones se registran y requieren controles alternativos.
10. Los hallazgos se clasifican como críticos, altos, medios o bajos; la gravedad puede cambiar con nuevas evidencias y debe justificarse.
11. Los resultados se comunican a los responsables autorizados con hallazgos, evidencias, acciones y fechas. El área auditada puede responder y aportar pruebas; el auditor evalúa y justifica mantener, modificar o retirar el hallazgo.
12. El cierre formal de una auditoría incluye informe final, conclusiones, respuestas, acciones pendientes, responsables, aprobación independiente y fecha. Cerrar la auditoría no cierra automáticamente las acciones pendientes.
13. Conservar el historial y la trazabilidad de auditorías para comparar períodos y detectar recurrencias. Los expedientes se conservan según categoría, obligaciones legales e investigaciones; su eliminación o anonimización requiere autorización y registro.
14. Proteger la integridad de expedientes mediante mecanismos como hashes, control de versiones, originales protegidos, alertas y almacenamiento seguro. Un hash por sí solo no sustituye los controles de acceso y respaldo.
15. Mantener respaldos independientes, cifrados y de acceso restringido para evidencias críticas; probar su restauración e integridad.
16. Supervisar el propio sistema de auditoría: disponibilidad de registros, almacenamiento, respaldos, integridad y alertas. Si falla un control esencial, se podrán restringir temporalmente operaciones críticas.
17. Las auditorías externas serán independientes, con acceso limitado, temporal y auditado, y podrán abarcar seguridad, privacidad, finanzas, permisos, proveedores, continuidad y procedimientos.
18. Las recomendaciones externas se registran con origen, riesgo, responsable, prioridad, fecha, estado, evidencia y eficacia; se evalúa su viabilidad y riesgo antes de implementarlas.

## 3. Gestión institucional de riesgos (puntos 232–240)

1. Mantener un registro central de riesgos tecnológicos/ciberseguridad, financieros, legales/regulatorios, operativos, de proveedores y reputación/confianza.
2. Cada riesgo registra descripción, probabilidad, impacto, prioridad, responsable, controles, tratamiento y riesgo residual.
3. La matriz combina probabilidad e impacto en niveles bajo, medio, alto o crítico. Un evento improbable con impacto catastrófico puede requerir prioridad alta o crítica.
4. Los tratamientos posibles son evitar, reducir, transferir o aceptar. La aceptación debe justificarse y autorizarse; no equivale a ignorar el riesgo.
5. Un responsable institucional coordina identificación, evaluación, seguimiento, comunicación e informes; cada área conserva la responsabilidad de gestionar sus propios riesgos. Se controlan conflictos si una persona acumula funciones.
6. Revisar el registro periódicamente y también ante incidentes, cambios importantes o nueva información. Actualizar probabilidad, impacto, controles, responsables y planes.
7. Los indicadores incluyen riesgos críticos/altos pendientes, sin responsable, planes atrasados, controles implementados, riesgos materializados, recurrencia, eficacia y exposición.
8. Definir apetito y tolerancia de riesgo por ámbito (seguridad, privacidad, finanzas, continuidad, proveedores, operaciones y reputación). Valores y autoridades quedan pendientes.
9. Los riesgos críticos generan alerta inmediata, notificación, responsable, contención autorizada, registro, seguimiento e informe.
10. Realizar simulacros controlados de escenarios como caída de servicios, filtración, indisponibilidad del proveedor de pagos, compromiso de cuenta administrativa y restauración; documentar resultados, tiempos y mejoras.

## 4. Continuidad del negocio y recuperación (puntos 241–250)

1. Mantener un Plan de Continuidad del Negocio (BCP) con actividades críticas, prioridades, responsables y sustitutos, recursos alternativos, procedimientos de emergencia, comunicaciones, proveedores y retorno a la normalidad. Coordinarlo con el plan de recuperación tecnológica (DRP).
2. Realizar un Análisis de Impacto al Negocio (BIA) para priorizar servicios según impacto en clientes, economía, seguridad, obligaciones legales y dependencias; determinar tiempos tolerables y recursos necesarios.
3. Definir un RTO por servicio o módulo: tiempo objetivo para recuperar su funcionamiento. Los valores se fijarán según BIA y capacidad real y se medirán en pruebas.
4. Definir un RPO por módulo o tipo de dato: pérdida máxima de información reciente tolerable, expresada en tiempo. Respaldos y replicación deben responder a ese objetivo; los valores quedan pendientes.
5. Documentar dependencias y orden de recuperación para restablecer primero los servicios necesarios, evitar dobles procesamientos y comprobar integridad y comunicación.
6. Si un componente falla, mantener operación degradada solo cuando sea segura. Restringir las funciones afectadas, evitar inconsistencias (por ejemplo, no confirmar reservas si inventario no responde), informar y reanudar progresivamente tras validar datos.
7. Comunicar interrupciones a los afectados indicando servicios disponibles, limitaciones, medidas, próxima actualización, restablecimiento e historial, sin exponer detalles técnicos sensibles.
8. Publicar una página de estado de ROSLYNDER con estado general y por componentes (acceso, publicaciones/escaparates, pedidos/reservas, pagos y mantenimiento). Estados: operativo, degradado, interrupción parcial o total.
9. Usar monitoreo independiente desde ubicaciones externas para detectar caídas parciales o totales, generar alertas y actualizar la página de estado; verificar también la recuperación.
10. Elaborar informes periódicos de disponibilidad y continuidad con uptime, interrupciones, incidentes, MTTR, RTO/RPO, mantenimientos, simulacros, problemas y acciones de mejora.

## 5. Acuerdos de nivel de servicio (puntos 251–252)

1. Los SLA podrán establecer compromisos de disponibilidad, atención según gravedad, prioridad, recuperación, responsabilidades de ROSLYNDER y proveedores, mantenimientos, excepciones, reclamaciones y posibles compensaciones.
2. Los compromisos no deben superar la capacidad técnica, operativa ni económica real. Los tiempos y porcentajes concretos quedan pendientes de medición y validación.
3. Los SLA podrán diferenciarse por plan: nivel de soporte, prioridad, tiempos de primera respuesta, canales y seguimiento, así como compromisos de disponibilidad técnica y económicamente viables.
4. Los incidentes críticos de seguridad, privacidad o integridad reciben protección y atención prioritaria con independencia del plan contratado.

## 6. Pendientes de definición

- Operaciones exactas sujetas a doble autorización y umbrales.
- Plazos de revisión de permisos, conservación de evidencias y auditorías.
- Matriz cuantitativa de probabilidad/impacto, apetito y tolerancia.
- Resultados del BIA y valores RTO/RPO por servicio.
- Metas de disponibilidad, MTTR, tiempos de atención y recuperación.
- Alcance, excepciones y compensaciones de cada SLA.
- Responsables nominales, herramientas y procedimientos técnicos.

## 7. Trazabilidad

Decisiones aprobadas por el usuario en conversaciones de análisis funcional, puntos 204–252. Consolidación: 2026-12-14. Este documento expresa reglas funcionales; no constituye diseño técnico, dictamen legal ni compromiso contractual definitivo.


## Requisitos complementarios aprobados — puntos 701–703 (2026-12-20)

**701. Trazabilidad distribuida.** Propagar un identificador de correlación (Correlation ID) entre React, Laravel, MySQL y procesos relacionados para reconstruir operaciones de extremo a extremo sin registrar secretos.

**702. Auditoría protegida de operaciones críticas.** Registrar actor/proceso, fecha, operación, recurso, resultado y evidencia; restringir acceso y proteger registros contra alteración o eliminación no autorizada.

**703. Historial de cambios comerciales.** Conservar versiones y responsables de cambios relevantes en datos y condiciones comerciales, permitiendo consultar valores anteriores y nuevos.


## Consolidación funcional — puntos 765–778 (2026-12-20)

**765. Preferencias de privacidad y comunicaciones.** Preferencias de canales, publicidad y consentimientos cuando proceda; separar avisos operativos de promoción.

**766. Derechos de protección de datos.** Tramitar acceso, rectificación, eliminación, oposición, portabilidad y suspensión; verificar identidad, responsable, plazos y respuesta. Cerrar cuenta no implica borrar registros sujetos a conservación legal.

**767. Incidentes y filtraciones.** Registrar detección, alcance, riesgo, contención, investigación, evidencias, recuperación y notificaciones aplicables.

**768. Auditorías de privacidad.** Revisar finalidades, bases legales, datos recopilados, accesos, permisos, conservación, solicitudes y medidas.

**769. Inventario de datos personales.** Identificar categorías, finalidades, sistemas, responsables, accesos, retención y medidas.

**770. Ciclo de vida de datos.** Controlar recopilación, almacenamiento, uso, actualización, conservación, supresión y anonimización.

**771. Proveedores con acceso a datos.** Identificar terceros, datos compartidos, finalidad, controles, contratos, transferencias y revocación.

**772. Evaluación de impacto.** Evaluar previamente tratamientos que puedan generar alto riesgo; no exigir una evaluación completa por cada función sin analizar riesgo.

**773. Transferencias internacionales.** Identificar proveedores/países, verificar condiciones y garantías legales, documentar y revisar.

**774. Cumplimiento normativo.** Mantener obligaciones, responsables, plazos, evidencias y revisión de cambios legales.

**775. Términos y condiciones.** Documentar reglas de compradores, vendedores, publicaciones, pedidos, pagos, cancelaciones y suspensiones con versiones y aceptación.

**776. Políticas de privacidad.** Explicar datos, finalidades, compartición, conservación, derechos y versiones.

**777. Cookies y seguimiento.** Identificar tecnologías necesarias, analíticas y publicitarias; informar y gestionar preferencias/consentimientos cuando corresponda.

**778. Propiedad intelectual.** Gestionar marca, logotipo, diseño, software, contenido de usuarios, denuncias y retirada de contenido conforme a procedimientos.

Los puntos 765–778 fueron aprobados conceptualmente; los plazos, bases legales específicas y procedimientos finales requieren validación jurídica.


## Consolidación funcional — puntos 751–755 (2026-12-21)

**Fase:** análisis funcional, integridad de datos y operaciones comerciales.  
**Fuente: PDF «Recuperación (1).pdf», adjunto en esta conversación (53 páginas; puntos 705–755; archivo recibido el 2026-12-21). Se conserva la distinción entre aprobación conceptual y decisiones técnicas pendientes. Los puntos 728 y 729 aparecen repetidos parcialmente por la continuidad/duplicación de páginas del PDF y se consolidan una sola vez.**

- **751. Integridad referencial entre entidades — aprobado conceptualmente:** mantener relaciones válidas entre usuarios, vendedores, establecimientos, productos, publicaciones y pedidos mediante claves primarias, foráneas, unicidad, restricciones y validaciones en Laravel/MySQL. Retirar un producto o publicación no debe destruir referencias ni historial de pedidos.
- **752. Integridad histórica de operaciones — aprobado conceptualmente:** conservar las condiciones comerciales originales de cada pedido: precio, descripción/referencia, cantidades, descuentos, vendedor, establecimiento, fechas y cambios de estado. Los cambios actuales del producto o precio no deben alterar operaciones pasadas; contemplar snapshots o registros históricos.
- **753. Trazabilidad comercial de extremo a extremo — aprobado conceptualmente:** reconstruir cada operación relacionando publicación, vendedor, establecimiento, comprador, pedido, precio, cantidad, inventario, pagos, cancelaciones, devoluciones y responsables de cambios. Utilizar identificadores relacionados y un historial verificable para reclamos, investigación y auditoría.
- **754. Conciliación de operaciones comerciales — aprobado conceptualmente:** comparar registros internos con fuentes/proveedores externos para detectar diferencias en pedidos, importes esperados y recibidos, pagos, reembolsos, comisiones, suscripciones, facturación, inventario y liquidaciones. Contemplar conciliación automática cuando existan integraciones y revisión manual de discrepancias.
- **755. Liquidaciones y pagos a vendedores — propuesto; aprobación no confirmada en el PDF:** contemplar registro de importes cobrados, cálculo de comisiones, identificación del vendedor beneficiario, estados e historial de liquidaciones, importes pendientes, devoluciones, contracargos y controles de autorización. Distinguir cobro del comprador, comisión de ROSLYNDER y liquidación del vendedor. El ejemplo de USD 100 con comisión hipotética del 5 % es ilustrativo y **no constituye una comisión aprobada**. Queda pendiente decidir si los pagos serán directos entre comprador y vendedor mediante proveedor especializado o intermediados por ROSLYNDER; la decisión tiene implicaciones legales, financieras y técnicas en Ecuador y no debe anticiparse.

### Dependencias y pendientes

Los puntos 751–754 requieren coordinación con el diseño de datos, pedidos, inventario, auditoría y futuras integraciones de pago. Para el punto 755 quedan pendientes confirmación conceptual, modelo de cobro/liquidación, proveedor, tratamiento de devoluciones/contracargos, reglas de comisión y validación legal/financiera. No se ha aprobado porcentaje de comisión, proveedor ni modelo de intermediación.


## Requisito aprobado — punto 901 (2026-12-21)

### 901. Gestión centralizada de la configuración funcional del sistema

ROSLYNDER deberá permitir que las personas administrativas debidamente autorizadas gestionen de forma centralizada los parámetros funcionales que determinan el comportamiento de la plataforma, sin requerir cambios de código para cada ajuste ordinario.

El alcance podrá incluir, según corresponda:
- Límites de publicaciones y capacidades asociados a los planes de suscripción.
- Parámetros operativos y límites de uso destinados a prevenir abusos o sobrecargas.
- Períodos de vigencia de determinadas operaciones o funcionalidades.
- Activación y desactivación controlada de funcionalidades.
- Parámetros funcionales de promociones y publicidad.

Los precios, comisiones y condiciones comerciales deberán respetar sus políticas y procesos específicos, incluyendo versionado, vigencia y trazabilidad; no se consideran automáticamente editables desde cualquier configuración funcional. Las credenciales, variables de entorno, servidores y demás parámetros técnicos quedan fuera de este requisito y pertenecen a la gestión técnica de infraestructura.

Todo cambio deberá:
1. Estar limitado por permisos adecuados según el tipo y el impacto del parámetro.
2. Validar valores permitidos y evitar configuraciones incoherentes o incompatibles.
3. Registrar quién realizó el cambio, cuándo, el motivo cuando corresponda, el valor anterior, el nuevo valor y su fecha de entrada en vigor.
4. Solicitar confirmación o autorización adicional para cambios sensibles, cuando el riesgo lo justifique.
5. Permitir revisar el historial y evaluar la reversión controlada cuando sea viable.
6. Evitar que cambios simultáneos o accidentales produzcan resultados inconsistentes.

Los cambios de configuración no modificarán retroactivamente pedidos, pagos, liquidaciones ni acuerdos comerciales ya confirmados. Cuando un cambio afecte operaciones en curso, su aplicación deberá respetar las condiciones vigentes de esas operaciones y las reglas de transición que se definan.

Los valores concretos, responsables, niveles de autorización, interfaces y mecanismos técnicos quedan pendientes de análisis y diseño. Los ejemplos numéricos utilizados durante la conversación son ilustrativos y no constituyen límites ni planes aprobados. Este requisito expresa una decisión funcional; no significa que la capacidad esté implementada ni que forme parte automáticamente del MVP.
