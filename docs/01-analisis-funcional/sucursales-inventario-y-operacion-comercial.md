# Sucursales, inventario y operación comercial

**Proyecto:** ROSLYNDER  
**Fase:** análisis funcional  
**Última consolidación:** 2026-12-25  
**Estado:** puntos 1492–1501 aprobados conceptualmente por el usuario.

Este documento reúne reglas funcionales relacionadas con la disponibilidad de productos, atención desde múltiples sucursales, traslados internos, control de calidad, conservación, vencimientos y almacenamiento. Complementa el módulo de inventario sin sustituirlo ni duplicar su autoridad sobre las existencias.

## 1492. Disponibilidad independiente de productos y establecimientos

**Objetivo:** evitar confusión entre la existencia física de un producto y la posibilidad real de comprarlo en un establecimiento.

- El catálogo puede permanecer visible aunque el establecimiento esté cerrado.
- La información de producto e inventario se conserva durante el cierre.
- Distinguir existencias registradas, disponibilidad comercial y disponibilidad para entrega o retiro.
- Mostrar cuándo volverá a operar el establecimiento cuando esa información esté disponible.
- Diferenciar producto agotado de producto temporalmente no disponible por cierre.
- Si existen sucursales, identificar cuáles pueden atender.
- No confirmar pedidos en una sucursal que no pueda atenderlos.

**Ejemplo:** una tienda tiene 20 unidades de arroz, pero está cerrada por feriado. El producto sigue visible con existencias registradas, pero no se acepta un pedido para atención durante el cierre.

## 1493. Gestión de pedidos con disponibilidad en múltiples sucursales

**Objetivo:** permitir que una empresa atienda pedidos desde una sucursal que tenga inventario y capacidad operativa.

- Comprobar inventario y disponibilidad de atención de cada sucursal.
- Evitar comprometer las mismas unidades en más de un pedido.
- Informar al comprador qué sucursal atenderá la operación.
- Admitir selección automática y manual, incluida la selección manual por el comprador.
- El vendedor podrá proponer una reasignación, pero deberá contar con aceptación del comprador.
- Considerar cercanía, disponibilidad, capacidad y preferencia del comprador.
- Si ninguna sucursal puede atender, informar que no existe disponibilidad para esa operación.
- Registrar cualquier reasignación.
- Un cambio de sucursal no modifica unilateralmente precio, costo de entrega ni condiciones acordadas.

**Ejemplo:** una sucursal tiene el producto, pero al comprador le resulta difícil desplazarse. Puede seleccionar otra sucursal o acordar atención en otra fecha, siempre que exista inventario y capacidad para cumplir.

## 1494. Coordinación de inventario y disponibilidad entre sucursales

**Objetivo:** mantener consistencia cuando una empresa atiende pedidos o mueve productos entre sucursales.

- Cada sucursal conserva su inventario individual.
- La empresa puede consultar existencias consolidadas sin convertirlas en un único inventario indiferenciado.
- Registrar traslados entre sucursales.
- Evitar ventas duplicadas de unidades reservadas.
- Conservar trazabilidad de pedidos reasignados.
- El traslado no significa que el pedido esté preparado ni listo para entrega.
- Identificar la sucursal responsable de preparar y entregar.

**Pendientes:** tiempos, costos y autorizaciones de traslados.

## 1495. Responsabilidad y trazabilidad de los traslados entre sucursales

**Objetivo:** identificar quién solicita, autoriza, prepara, despacha, transporta y recibe productos.

- Registrar solicitud y autorización.
- Registrar productos y cantidades preparados y despachados.
- Identificar al responsable del transporte.
- Confirmar cantidades y estado en la recepción.
- Registrar diferencias, daños y faltantes.
- Conservar historial de participantes y movimientos.

**Ejemplo:** Guayaquil despacha cinco unidades a Durán; la sucursal destinataria confirma la recepción. Si recibe cuatro, se registra la diferencia y se investiga.

**Pendientes:** responsabilidad económica por pérdidas, daños, diferencias y costos de transporte.

## 1496. Gestión de productos dañados, perdidos o faltantes durante traslados internos

**Objetivo:** evitar correcciones silenciosas y controlar diferencias entre despacho y recepción.

- Registrar daños, faltantes y sobrantes.
- Admitir fotografías, documentos y observaciones como evidencias.
- Identificar responsables de preparación, despacho, transporte y recepción.
- Separar del inventario disponible las unidades dañadas o cuestionadas.
- Investigar antes de atribuir responsabilidad.
- Registrar ajustes, reposiciones o compensaciones cuando correspondan.

**Ejemplo:** se despachan diez unidades; se reciben siete en buen estado, dos dañadas y una faltante. Las tres unidades cuestionadas quedan fuera del inventario comercial disponible mientras se resuelve la incidencia.

**Pendientes:** procedimientos de investigación, plazos de reporte y criterios de compensación.

## 1497. Control de calidad de productos antes de su traslado y recepción

**Objetivo:** distinguir daños preexistentes de daños ocurridos durante el traslado.

- Registrar el estado antes del despacho.
- Clasificar condición del producto (por ejemplo, nuevo, usado o reacondicionado) cuando corresponda.
- Admitir fotografías y observaciones según categoría y riesgo.
- Inspeccionar la recepción y comparar con el estado de salida.
- Aplicar controles adicionales a productos frágiles, perecederos o sensibles.
- No incorporar automáticamente al inventario disponible productos no aptos o cuestionados.
- Conservar inspecciones, evidencias y responsables.

**Pendientes:** categorías que requieren inspección obligatoria, evidencias mínimas y controles técnicos o sanitarios aplicables.

## 1498. Condiciones especiales de conservación y transporte de productos

**Objetivo:** preservar las características y calidad de productos que requieren condiciones específicas.

- Identificar requisitos de refrigeración, congelación o temperatura controlada.
- Registrar precauciones de manipulación y embalaje.
- Considerar tiempos máximos de traslado cuando correspondan.
- Detectar incumplimientos de conservación.
- Restringir la comercialización de productos posiblemente deteriorados hasta su evaluación.
- Conservar condiciones declaradas, responsables e incidencias.

**Pendientes:** requisitos por categoría, controles de temperatura y evidencias necesarias. No todos los productos requieren estos controles.

## 1499. Gestión de productos perecederos y fechas de vencimiento

**Objetivo:** evitar comercializar productos vencidos o que no puedan cumplir la vida útil requerida al momento de entrega.

- Registrar fechas de elaboración y vencimiento cuando correspondan.
- Alertar sobre productos próximos a vencer.
- Impedir comercializar productos vencidos.
- Identificar lotes.
- Aplicar rotación FEFO (primero en vencer, primero en salir) cuando corresponda.
- Comprobar que el producto conserve condiciones adecuadas hasta la entrega prevista.
- Registrar retiro de productos vencidos, deteriorados o retirados de circulación.
- Conservar historial de lotes, movimientos, ventas y ajustes.

**Ejemplo:** de varios lotes de yogur, priorizar el que vence primero, siempre que siga apto y cumpla condiciones de conservación y entrega.

**Pendientes:** categorías sujetas a vencimiento obligatorio, administración de lotes y margen mínimo de vida útil por producto.

## 1500. Clasificación de productos según sus requisitos de almacenamiento y comercialización

**Objetivo:** utilizar la naturaleza del producto para activar controles adecuados en almacenamiento, inventario, traslado y venta.

- Clasificar productos perecederos y no perecederos.
- Identificar productos refrigerados o congelados.
- Identificar productos frágiles o de manipulación especial.
- Identificar productos sujetos a control de lotes y vencimientos.
- Activar controles por categoría, sin imponer requisitos innecesarios a otros productos.
- Ampliar la clasificación cuando se incorporen nuevas actividades económicas.

**Ejemplo:** arroz, leche, yogur, vasos de vidrio y detergente requieren controles diferentes según sus características y normativa aplicable.

**Pendientes:** catálogo de clasificaciones, atributos y reglas específicas por categoría.

## 1501. Requisitos de almacenamiento según la naturaleza del producto

**Objetivo:** conservar productos en condiciones adecuadas mientras forman parte del inventario de cada establecimiento.

- Identificar requisitos de temperatura, humedad, ventilación y protección cuando correspondan.
- Evitar almacenamiento conjunto de productos incompatibles o que puedan contaminarse o deteriorarse.
- Aplicar controles adicionales a categorías sensibles o reguladas conforme a la normativa.
- Registrar productos afectados por condiciones inadecuadas.
- Generar alertas cuando las condiciones puedan comprometer la calidad.
- Restringir temporalmente la venta de productos cuya conservación esté en duda.
- Identificar establecimiento y responsables.
- Conservar inspecciones, incidencias y medidas correctivas.

**Ejemplo:** si falla la refrigeración de una tienda, registrar la incidencia y separar los yogures posiblemente afectados para evaluación, en lugar de mantenerlos automáticamente disponibles para venta.

**Pendientes:** controles manuales o automatizados, integración futura con sensores y requisitos específicos por categoría.

## Relaciones y criterios transversales

- Los puntos 1492–1493 se relacionan con disponibilidad comercial, pedidos y sucursales.
- Los puntos 1494–1496 regulan inventario y traslados internos.
- Los puntos 1497–1498 regulan calidad, conservación y transporte.
- Los puntos 1499–1501 regulan vencimientos, clasificación y almacenamiento.
- La clasificación del producto debe activar requisitos adecuados sin convertir todos los controles en obligatorios para todos los productos.
- Distinguir inventario físico, inventario reservado, inventario disponible e inventario no disponible. El inventario comercial disponible debe excluir unidades vencidas, dañadas, retenidas o bajo revisión.
- El inventario de cada sucursal permanece individual; una vista consolidada no elimina la separación de existencias.
- Las decisiones de selección de sucursal deben respetar la elección del comprador y las condiciones ya acordadas.

## Alcance y pendientes comunes

Los puntos 1492–1501 son decisiones funcionales aprobadas conceptualmente. No representan funcionalidades implementadas ni compromiso automático de MVP. Permanecen pendientes los parámetros, plazos, categorías, responsables, permisos, fórmulas de selección, procedimientos, requisitos regulatorios y mecanismos técnicos. Las exigencias legales y sanitarias deberán validarse para cada categoría y jurisdicción antes de su implementación.


## 1502. Inspecciones periódicas de las condiciones de almacenamiento

**Objetivo:** comprobar que las áreas de almacenamiento mantienen condiciones adecuadas para los productos que contienen.

- Registrar fecha, establecimiento, área inspeccionada y responsable.
- Verificar limpieza, ventilación, humedad, temperatura y otros factores cuando correspondan.
- Identificar productos o lotes afectados.
- Adjuntar observaciones y evidencias.
- Registrar alertas, medidas correctivas, responsables y reinspecciones.
- Aplicar controles según la naturaleza y riesgo de cada categoría.

**Pendientes:** periodicidad, listas de comprobación, umbrales, responsables y controles manuales o automatizados.

## 1503. Gestión de productos afectados por condiciones inadecuadas de almacenamiento

**Objetivo:** evitar que productos posiblemente deteriorados continúen disponibles para comercialización sin evaluación.

- Identificar productos y lotes expuestos a condiciones inadecuadas.
- Retirar temporalmente de disponibilidad las unidades cuestionadas.
- Registrar la incidencia, período de exposición, ubicación y evidencias.
- Evaluar si corresponde liberar, mantener retenido, devolver o descartar el producto.
- Justificar y autorizar la decisión.
- No devolver automáticamente los productos a disponibilidad solo porque se haya corregido la condición del almacén.

## 1504. Trazabilidad de condiciones de almacenamiento por lote

**Objetivo:** relacionar cada lote con las ubicaciones y condiciones a las que estuvo expuesto.

- Relacionar lotes con establecimientos, áreas y períodos de almacenamiento.
- Vincular inspecciones, incidencias, alertas y cambios de ubicación.
- Conservar fechas, responsables y evidencias.
- Permitir identificar qué lotes pudieron verse afectados por una incidencia.
- Facilitar consultas y retiros selectivos sin afectar innecesariamente otros lotes.

## 1505. Gestión de retiros preventivos de productos del mercado

**Objetivo:** coordinar el retiro de productos que puedan representar riesgos o que deban dejar de comercializarse por una alerta o decisión competente.

- Identificar producto, fabricante, proveedor, vendedor, sucursales y lotes afectados.
- Suspender o restringir su comercialización según el alcance de la medida.
- Localizar unidades disponibles, reservadas, vendidas y entregadas.
- Identificar pedidos y compradores relacionados cuando corresponda y sea legítimo.
- Registrar notificaciones, devoluciones, reposiciones, reembolsos y otras medidas.
- Conservar autorización, motivo, alcance, responsables, evidencias y seguimiento.
- Diferenciar retiro preventivo, retiro confirmado y cierre de la medida.

**Pendientes:** quién puede ordenar o autorizar cada tipo de retiro, tratamiento de urgencias y coordinación con autoridades ecuatorianas competentes.

## 1506. Comunicación y seguimiento de alertas de seguridad de productos

**Objetivo:** comunicar alertas y dar seguimiento a las acciones necesarias para proteger a compradores y participantes de la cadena comercial.

- Admitir alertas originadas por vendedores, fabricantes, proveedores, compradores o autoridades.
- Clasificar gravedad, alcance y riesgo, sin presentar una alerta como hecho confirmado cuando aún esté en evaluación.
- Relacionar la alerta con productos, lotes, establecimientos y retiros.
- Notificar a los participantes pertinentes según su relación con el producto.
- Registrar envío, entrega o lectura cuando técnicamente sea posible, sin confundirlos con cumplimiento.
- Permitir actualizar, cerrar o rectificar la alerta conservando su historial.
- Minimizar los datos personales compartidos y limitar el acceso a quienes deban actuar.

**Relaciones:** puntos 1497–1505; inventario, almacenamiento, lotes, trazabilidad, reclamaciones y notificaciones.


## Alcance actualizado

Los puntos 1492–1506 son decisiones funcionales aprobadas conceptualmente. No representan funcionalidades implementadas ni compromiso automático de MVP. Los parámetros, periodicidades, umbrales, responsables, procedimientos, requisitos por categoría y mecanismos técnicos no definidos permanecen pendientes. Los controles deben adaptarse a la naturaleza del producto y a la normativa aplicable.
