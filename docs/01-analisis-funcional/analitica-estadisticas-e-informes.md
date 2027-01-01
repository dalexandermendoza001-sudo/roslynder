# Analítica, estadísticas e informes

**Proyecto:** ROSLYNDER  
**Fase:** análisis funcional  
**Estado:** requisitos aprobados conceptualmente  
**Fecha de consolidación:** 2026-12-19  
**Puntos:** 555–586  
**Fuente:** decisiones confirmadas por el usuario durante el análisis funcional.  
**Alcance:** especificación funcional; no representa funcionalidades implementadas ni define por sí sola el alcance del MVP.

## Propósito

Definir las capacidades de medición, análisis, informes y apoyo a decisiones de ROSLYNDER. La analítica debe permitir conocer el comportamiento del marketplace, evaluar su crecimiento, detectar problemas y oportunidades y medir los resultados de las acciones administrativas.

## Requisitos aprobados

### 555. Panel general del marketplace
Panel administrativo con indicadores generales de usuarios, compradores, vendedores, productos, publicaciones, interacciones, pedidos y crecimiento. Se mantiene separado de los paneles comerciales de cada vendedor y de los módulos financieros operativos.

### 556. Filtros y períodos
Permitir filtrar por fechas, categorías, tipo de usuario, perfil comercial, ubicación y estado; comparar períodos equivalentes y conservar los criterios usados en cada consulta o informe.

### 557. Adquisición de usuarios
Medir registros, verificaciones de correo, abandonos, canales de adquisición (búsqueda, redes, publicidad, enlaces, recomendaciones y acceso directo), conversión de visitantes a registros y costo de adquisición cuando existan datos suficientes. Respetar privacidad y consentimiento aplicables.

### 558. Retención y actividad
Medir usuarios activos diarios, semanales y mensuales (DAU/WAU/MAU), nuevos y recurrentes, frecuencia, tiempo de actividad, retorno y abandono, diferenciando compradores y vendedores. Una cuenta registrada no equivale a un usuario activo.

### 559. Embudo de conversión del comprador
Medir el recorrido visitante → exploración → interacción → inicio de pedido → compra completada, identificando abandonos. Iniciar un pedido no equivale a una venta completada ni a un cobro confirmado.

### 560. Embudo de conversión del vendedor
Medir interesado → registro → verificación → perfil comercial → productos → primera publicación → primera interacción → primera venta completada. Diferenciar una tienda configurada de un vendedor activo.

### 561. Productos y publicaciones
Medir productos registrados, disponibles y agotados; publicaciones activas, archivadas y vencidas; visualizaciones, clics, favoritos, consultas, adiciones al carrito y pedidos. Producto y publicación son entidades separadas y sus métricas también.

### 562. Interacciones y comportamiento
Analizar me gusta, comentarios, compartidos, favoritos, visitas a perfiles, búsquedas, consultas, anuncios, productos consultados y progresión hacia pedidos. Usar datos agregados y evitar acceder innecesariamente al contenido de conversaciones privadas.

### 563. Búsquedas y demanda
Identificar términos frecuentes, categorías y productos demandados, búsquedas sin resultados, zonas con baja oferta y oportunidades derivadas de la relación entre demanda y oferta. Presentar resultados agregados.

### 564. Estadísticas geográficas
Analizar usuarios, compradores, vendedores, productos, publicaciones, pedidos, categorías, demanda, oferta y crecimiento por provincia, ciudad o zona. Distinguir ubicación del comprador, del vendedor y de cada sucursal.

### 565. Ventas y pedidos del marketplace
Medir estados de pedidos, valor de pedidos, ventas completadas, promedio por pedido, productos destacados y evolución temporal. Diferenciar pedidos creados, ventas completadas y cobros realmente confirmados.

### 566. Rendimiento de vendedores
Analizar ventas, pedidos, pedidos completados y cancelados, tiempos de preparación y respuesta, calificaciones, productos, publicaciones y evolución. Las estadísticas por sí solas no deben generar sanciones automáticas.

### 567. Reputación y confianza
Analizar calificaciones, satisfacción, reclamos resueltos, cumplimiento, antigüedad, verificaciones e incidentes comprobados. Las denuncias no verificadas no deben reducir la reputación.

### 568. Publicidad y campañas
Medir campañas y anuncios, impresiones, clics válidos, CTR, consultas, visitas, conversiones, presupuesto, CPC/CPA y resultados por categoría o ubicación. Diferenciar tráfico orgánico y patrocinado y aplicar controles antifraude.

### 569. Suscripciones y planes
Medir altas, renovaciones, cambios de plan, estados, ingresos registrados, pagos pendientes o fallidos, cancelaciones y distribución por perfil comercial. Los ingresos registrados no equivalen necesariamente a cobros confirmados.

### 570. Soporte
Medir solicitudes, estados, primera respuesta, resolución, atrasos, motivos, escalaciones, satisfacción y rendimiento, diferenciando atención humana y asistencia de IA.

### 571. Inventario y disponibilidad
Analizar productos disponibles, agotados o con bajo inventario, rotación, movimientos, diferencias, transferencias, recepciones y faltantes de stock frente a pedidos. Respetar la privacidad de cada negocio.

### 572. Sucursales y expansión
Medir negocios con varias sucursales, estado, ubicación, pedidos y ventas por sucursal, productos, atención, crecimiento y comparación. Restringir la información financiera según permisos.

### 573. Calidad y rendimiento desde la perspectiva del usuario
Medir carga de páginas, búsqueda, disponibilidad, errores, registros, pedidos, imágenes y videos, experiencia móvil y navegación. Complementa el monitoreo técnico de infraestructura; no lo sustituye.

### 574. Informes automáticos
Permitir informes diarios, semanales, mensuales, trimestrales y anuales con indicadores, comparaciones, variaciones, alertas, gráficos y recomendaciones.

### 575. Exportación de informes
Permitir exportar a PDF, XLSX y CSV según permisos, filtros e intervalo seleccionado. Incluir período, fecha de generación, definiciones de indicadores y controles de protección de información sensible; registrar exportaciones relevantes.

### 576. Paneles según nivel de acceso
Separar vistas y permisos para administración general, área comercial, financiera, soporte y analistas. Registrar consultas y exportaciones cuando corresponda.

### 577. Calidad y consistencia de datos
Evitar duplicados, detectar datos incompletos y actividad automatizada, mantener definiciones uniformes y documentar actualización y procedencia. Corregir sin borrar el historial. Distinguir, por ejemplo, diez visualizaciones de una persona de diez personas diferentes.

### 578. Privacidad en analítica
Aplicar agregación o anonimización cuando corresponda, acceso mínimo, límites a descargas, retención definida y auditoría. No exponer conversaciones privadas ni datos personales que no sean necesarios para el análisis.

### 579. Detección de anomalías
Detectar variaciones inusuales en registros, clics, pedidos, cancelaciones, ventas, publicidad, búsquedas y rendimiento. Una alerta señala algo que debe investigarse; no confirma fraude ni culpabilidad.

### 580. Comparación entre períodos
Comparar día, semana, mes, trimestre, año o intervalos personalizados con períodos equivalentes. Considerar estacionalidad, temporadas y feriados para evitar conclusiones engañosas.

### 581. Objetivos y metas de crecimiento
Permitir que la administración defina metas medibles, períodos, responsables y resultados esperados; supervise avances, compare resultados, genere alertas y modifique metas conservando su historial. Las cifras usadas como ejemplos durante el análisis son ilustrativas y no constituyen objetivos aprobados.

### 582. Recomendaciones para la toma de decisiones
Utilizar datos estadísticos para sugerir oportunidades y acciones, como categorías con alta demanda y poca oferta, ciudades para expansión, problemas en el proceso de compra, vendedores que podrían necesitar capacitación, planes con baja aceptación o campañas de bajo rendimiento. La IA puede ayudar a analizar y explicar tendencias. Las recomendaciones son orientativas: no deben cambiar automáticamente planes, precios, cuentas, permisos ni operaciones financieras.

### 583. Seguimiento de acciones y resultados
Registrar problema u oportunidad, datos que respaldan la decisión, acción propuesta y acción aprobada, responsable, fechas, plazo, resultado esperado, resultado obtenido y evaluación. Permitir comprobar si las decisiones producen mejoras.

### 584. Alertas estratégicas de crecimiento
Generar alertas ante disminuciones de registros, vendedores activos o pedidos completados; aumentos de cancelaciones, búsquedas sin resultados o costos; reducción de ingresos por suscripciones y problemas de disponibilidad. Cada alerta tendrá prioridad, explicación, fecha, módulo relacionado y estado de atención. No ejecutará cambios por sí misma.

### 585. Tablero de indicadores clave (KPI)
Ofrecer una vista centralizada con indicadores de usuarios, comercios, marketplace, ventas, finanzas, publicidad, tecnología y soporte. Permitir consultar tendencias, comparar períodos y profundizar según permisos.

### 586. Cierre y evaluación del módulo
Evaluar crecimiento del marketplace; usuarios y vendedores; productos, publicaciones e interacciones; demanda y oportunidades; publicidad y suscripciones; ventas, finanzas y sucursales; soporte y satisfacción; rendimiento de plataforma; informes y exportaciones; privacidad, calidad de datos, anomalías, alertas, objetivos, decisiones y resultados. Revisar precisión, facilidad de uso, costo de mantenimiento y capacidad de crecimiento.

## Criterios transversales

- Diferenciar siempre registros, actividad, pedidos, ventas y cobros confirmados.
- Definir cada KPI, fórmula, fuente, periodicidad, responsable y limitaciones antes de usarlo para decisiones.
- Aplicar permisos por rol y negocio, minimización de datos y trazabilidad de consultas/exportaciones.
- Evitar que una métrica aislada produzca sanciones o conclusiones automáticas.
- Mantener separados el análisis general del marketplace, las estadísticas privadas de cada negocio y la contabilidad formal.
- Los objetivos cuantitativos, umbrales de alertas, fórmulas definitivas, retención y herramientas quedan pendientes de definición en etapas posteriores.

## Estado y límites

Los puntos 555–586 fueron aprobados conceptualmente por el usuario el 2026-12-19. No implican implementación, selección de herramientas, definición de presupuestos ni inclusión automática en el MVP.


## Consolidación funcional — puntos 782–786 (2026-12-20)

**782. Estadísticas comerciales.** Medir visitas, consultas, pedidos, ventas, tendencias, productos, sucursales y rentabilidad con datos suficientes, respetando permisos y privacidad.

**783. Informes comerciales.** Informes de ventas, pedidos, inventario, costos y sucursales, con filtros, períodos, exportaciones, permisos, fecha y criterios.

**784. Dashboards.** Paneles diferenciados por función y permisos; los indicadores consultan módulos fuente sin copias independientes inconsistentes.

**785. Objetivos y metas.** Metas por período, producto, ingresos o cantidades; avance, comparaciones, alertas e historial. No garantizan ventas.

**786. Recomendaciones comerciales.** Sugerencias de productos complementarios, tendencias y oportunidades mediante reglas iniciales y posible IA futura; respetar privacidad y separar anuncios pagados.

Aprobados conceptualmente; fórmulas, umbrales y métricas definitivas quedan pendientes.


## Consolidación funcional — gestión de informes administrativos (puntos 2215–2234; renumeración del bloque conversado como 2151–2170, 2026-12-31)

- **2215. Gestión de exportación de informes.** Exportar informes en formatos autorizados, respetando filtros, permisos y protección de información.
- **2216. Gestión del historial de informes.** Conservar versiones, fechas, criterios y resultados de informes generados.
- **2217. Gestión de acceso a informes administrativos.** Restringir consulta y descarga según rol, responsabilidad y necesidad de acceso.
- **2218. Gestión de actualización de informes.** Actualizar informes cuando cambien los datos de origen, conservando la referencia a resultados anteriores.
- **2219. Gestión de validación de informes.** Comprobar integridad, consistencia, período, filtros y procedencia antes de publicar o utilizar resultados.
- **2220. Gestión de distribución de informes.** Entregar informes a destinatarios autorizados por canales definidos y registrar la distribución.
- **2221. Gestión de restricciones de información en informes.** Ocultar, agregar o limitar datos sensibles según finalidad y permisos.
- **2222. Gestión de auditoría de informes.** Registrar generación, consulta, exportación, distribución, actualización y acciones relevantes.
- **2223. Gestión de eliminación de informes.** Controlar eliminación conforme a permisos y políticas de conservación, evitando borrar evidencias sujetas a retención.
- **2224. Gestión de recuperación de informes.** Recuperar informes cuando proceda, verificando integridad, autorización y trazabilidad.
- **2225. Gestión de disponibilidad de informes.** Mantener accesibles los informes autorizados y detectar indisponibilidad o pérdida de acceso.
- **2226. Gestión de tiempos de respuesta de informes.** Supervisar y mejorar el tiempo requerido para consultar o generar informes.
- **2227. Gestión de fallos en la generación de informes.** Detectar ejecuciones fallidas o incompletas y conservar información suficiente para investigar y corregir.
- **2228. Gestión de notificaciones sobre fallos de informes.** Informar a responsables autorizados de fallos y resultados incompletos, evitando duplicación de avisos.
- **2229. Gestión de prioridades en la generación de informes.** Ordenar solicitudes según criticidad y evitar que informes no urgentes bloqueen procesos esenciales.
- **2230. Gestión de programación de informes.** Definir frecuencia, período, filtros, destinatarios y condiciones de generación programada.
- **2231. Gestión de ejecución automática de informes.** Ejecutar programaciones, validar datos, registrar inicio y fin, detectar fallos y evitar duplicaciones.
- **2232. Gestión de cancelación de informes programados.** Permitir cancelar programaciones o ejecuciones con autorización, motivo, registro y notificación.
- **2233. Gestión de reprogramación de informes.** Modificar fechas, frecuencia o condiciones con autorización, conservando historial y evitando duplicaciones.
- **2234. Gestión de historial de programaciones y ejecuciones.** Conservar cambios, cancelaciones, horarios, estados, resultados e informes asociados con consulta protegida.

**Pendientes:** formatos, filtros, destinatarios, canales, permisos, periodicidades, umbrales de rendimiento, reglas de conservación, recuperación y reejecución. No se fijan valores ni herramientas por inferencia.

**Estado:** puntos 2215–2234 aprobados conceptualmente por el usuario; no implican implementación ni inclusión automática en el MVP.  
**Fuente:** conversación de análisis funcional ROSLYNDER, 2026-12-31. Los identificadores 2151–2170 usados durante esa conversación se reasignan aquí para evitar colisión con el historial documental.
