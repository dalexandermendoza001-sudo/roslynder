# Titularidad, colaboradores y controversias de perfiles comerciales

## Estado y alcance

- **Fase:** análisis funcional.
- **Estado:** decisiones aprobadas por el usuario.
- **Fecha de consolidación:** 2026-12-15.
- **Fuente:** conversaciones de análisis funcional ROSLYNDER, puntos 271–287.
- **Alcance:** reglas funcionales de acceso delegado, transferencia de titularidad, recuperación y controversias. No constituye asesoría legal ni diseño técnico.

## 1. Colaboradores y permisos (271–278)

1. Los colaboradores tendrán permisos independientes por perfil comercial. Una misma cuenta podrá colaborar en varios perfiles con permisos distintos.
2. Se podrá invitar mediante correo electrónico o teléfono, incluso si la persona todavía no tiene cuenta ROSLYNDER. La invitación se activa después de aceptar, registrarse y verificar su identidad.
3. Revocar a un colaborador elimina inmediatamente su acceso al perfil correspondiente, sin eliminar su cuenta ni afectar sus accesos a otros perfiles. Se conserva el historial de operaciones y se audita la revocación.
4. El modelo combinará roles predefinidos con permisos configurables. Catálogo inicial propuesto: administrador del negocio, encargado de ventas, encargado de inventario, cajero y visor/consultor. El detalle de permisos de cada rol queda pendiente.
5. Administrar colaboradores será un permiso especial. Solo el titular y los administradores del negocio expresamente autorizados podrán invitar, asignar roles, cambiar permisos, suspender o revocar accesos.
6. Los permisos podrán limitarse al perfil completo, a una sucursal o a recursos/operaciones concretas. Un colaborador podrá tener permisos distintos en cada sucursal.
7. Los cambios de permisos tendrán efecto inmediato, registrarán responsable, fecha, perfil y permisos anteriores/nuevos, y deberán invalidar o actualizar sesiones para evitar privilegios obsoletos.
8. Los estados de sucursal serán:
   - **Activa:** operaciones ordinarias.
   - **Suspendida:** interrupción temporal, con posibilidad de reactivación.
   - **Cerrada permanentemente:** no admite nuevas operaciones; conserva historial y no se reabre mediante una acción ordinaria.
9. Suspender o cerrar una sucursal no elimina cuentas de colaboradores ni sus accesos a otras sucursales. Se conservan ventas, pedidos, inventario e historial de auditoría. La suspensión temporal podrá revertirse mediante configuración autorizada.

## 2. Transferencia de titularidad (279–282)

1. La titularidad de un perfil comercial podrá transferirse a otra cuenta ROSLYNDER.
2. Se verificará identidad y autoridad del titular actual; el nuevo titular deberá aceptar. Se exigirá confirmación adicional y se registrarán titular anterior/nuevo, fecha, motivo declarado, alcance y estado de confirmación.
3. Se conserva el perfil, sucursales, productos/publicaciones según su estado, operaciones, inventario e historial. Las acciones históricas seguirán atribuidas a quien las realizó.
4. Los colaboradores se conservan después de la transferencia, pero el nuevo titular revisará sus permisos. Los privilegios administrativos y financieros quedan suspendidos hasta su nueva autorización; los permisos operativos quedan sujetos a revisión y solo se mantienen durante la transición cuando sean seguros.
5. Por defecto, la transferencia incluye el perfil completo y todas sus sucursales. Se podrán excluir sucursales mediante acuerdo explícito; cada sucursal excluida deberá tener un responsable/titular definido para continuar.
6. Antes de ejecutar se revisarán pedidos pendientes, reservas de inventario, ventas incompletas, cuentas por cobrar/pagar e inventario. Las partes aceptarán un informe de situación. La aceptación dentro de ROSLYNDER no sustituye acuerdos legales o contables externos.
7. Cada perfil conservará historial de titularidad: titulares anteriores/actuales, fechas de inicio y fin, cuentas, motivo declarado, sucursales incluidas/excluidas y confirmaciones. Acceso restringido; no será público por defecto.
8. Solo podrá existir una transferencia activa por perfil. Mientras esté pendiente se bloquearán otros cambios de titularidad y cambios administrativos críticos; las operaciones ordinarias autorizadas continuarán. Se podrá cancelar antes de ejecutarla, con auditoría, y se notificará a las partes.
9. Estados del proceso: borrador, pendiente de aceptación, en revisión, confirmado, ejecutado, cancelado, rechazado y vencido.

## 3. Recuperación de titularidad (283)

La recuperación de titularidad será un procedimiento especial, separado de la recuperación de una cuenta. Podrá atender pérdida de acceso, pérdida de correo/teléfono, cuenta comprometida, incapacidad legal o fallecimiento, entre otros supuestos que requieren reglas adicionales.

Se verificará identidad y autoridad legítima, se revisarán evidencias y se requerirá revisión administrativa independiente. Todas las acciones quedarán auditadas y se notificará a las partes cuando sea seguro. Recuperar una cuenta no recupera automáticamente la titularidad de un perfil.

## 4. Controversias de titularidad (284–287)

1. Si varias personas reclaman la titularidad, se suspenden transferencias y cambios administrativos críticos; las operaciones ordinarias seguras pueden continuar.
2. Se abre un expediente de controversia, se reúnen evidencias y respuestas y se auditan las actuaciones. No se decide únicamente por quién registró primero el perfil.
3. El procedimiento de ROSLYNDER no sustituye a tribunales ni autoridades competentes para resolver disputas legales de propiedad.
4. Resultados posibles:
   - **Resuelta:** se establece quién queda autorizado para administrar.
   - **No resuelta:** no hay evidencia suficiente para que ROSLYNDER determine el caso.
   - **Escalada:** requiere especialista o autoridad competente.
   En casos no resueltos o escalados se mantienen las restricciones críticas necesarias.
5. Se separarán, cuando sea posible, recepción, investigación y resolución:
   - Administrador receptor: abre expediente y recopila información.
   - Revisor autorizado: evalúa evidencias y declaraciones.
   - Resolutor independiente: emite decisión motivada.
   - Segundo revisor: interviene en decisiones de alto impacto.
6. Nadie con interés personal, familiar, comercial o económico podrá resolver el caso. Los conflictos se declaran, generan recusación y reasignación; ocultarlos puede dar lugar a revisión administrativa.
7. Las decisiones serán razonadas y registradas. Las partes recibirán resultado y motivos compatibles con la confidencialidad. Se preserva el historial y se permite revisión por nueva evidencia o irregularidad.
8. Cualquiera de las partes podrá apelar por nueva evidencia, error de procedimiento, conflicto de interés o información incorrecta/incompleta. La apelación será revisada por alguien distinto del decisor original.
9. Durante la apelación continúan las restricciones críticas necesarias, las operaciones seguras y la preservación de evidencias. No se permitirán cambios que perjudiquen a las partes.
10. Resultados de apelación: **confirmada**, **modificada** o **anulada** (inicia una nueva revisión independiente). La resolución es final dentro de ROSLYNDER; no habrá apelaciones internas sucesivas, pero el caso podrá reabrirse por nueva evidencia relevante o irregularidad grave. Se conservan las vías externas ante autoridades.
11. Si una parte discrepa, se registra su desacuerdo, se conserva el expediente y se explican las vías externas disponibles.
12. Los expedientes no se eliminan mediante acciones ordinarias. Se preservan evidencias, decisiones, apelaciones y auditoría; el acceso, consulta, modificación y exportación se auditan. La eliminación o anonimización se somete a una política formal de retención, privacidad y obligaciones legales.
13. Identidades, documentos, evidencias y comunicaciones son confidenciales; solo accede personal autorizado. No se publican detalles salvo autorización o deber legal.
14. Si no existe un administrador independiente disponible, se restringe la revisión y se designa un especialista externo o revisor independiente que cumpla requisitos de experiencia, independencia, confidencialidad, acceso limitado y trazabilidad. No recibe permisos generales de administración.
15. El revisor externo emite un informe razonado; la autoridad independiente autorizada de ROSLYNDER toma la decisión final y justifica cualquier desviación de la recomendación.
16. Se revisará periódicamente la calidad de los casos: errores, demoras, conflictos, patrones injustificados y acciones correctivas. Indicadores: casos recibidos/resueltos/pendientes, tiempo medio, apelaciones, decisiones modificadas/anuladas, conflictos detectados y acciones correctivas completadas.
17. Podrán publicarse estadísticas agregadas y anónimas, sin identidades, evidencias ni datos comerciales confidenciales. La publicación requiere preparación de datos, revisión de anonimización y exactitud, aprobación independiente y registro de versión/autorización.
18. La política se revisará ante cambios legales, tecnológicos u operativos. Cada cambio registra motivo, proponente, aprobador, fecha efectiva, versión e impacto en casos abiertos. Cada expediente conserva la versión de política vigente al inicio, salvo obligación legal o transición formal protegida.

## 5. Pendientes

- Definición detallada de permisos de cada rol predefinido.
- Evidencias, plazos y requisitos legales aplicables a recuperación y controversias.
- Reglas para incapacidad, fallecimiento, sucesión y representación legal.
- Criterios de seguridad para mantener permisos operativos durante transferencias.
- Plazos de conservación y reglas de anonimización.
- Umbrales de segundo revisor y criterios de escalamiento.
- Catálogo de autoridades independientes y procedimiento de designación.

La aprobación funcional de estas reglas no determina por sí sola la titularidad legal de un negocio ni reemplaza asesoría jurídica.
