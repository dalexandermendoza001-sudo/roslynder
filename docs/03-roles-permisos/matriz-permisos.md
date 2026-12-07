# 03.2 — Matriz de permisos

## Objetivo

Relacionar las acciones que el sistema permite ejecutar con los roles, el perfil comercial y el alcance de los recursos. La matriz se completará durante el análisis funcional y no representa todavía una configuración técnica.

## Diferencia entre rol y permiso

- **Rol:** agrupa capacidades generales de una cuenta.
- **Permiso:** identifica una acción concreta que puede autorizarse.
- **Alcance:** limita sobre qué recurso puede ejecutarse esa acción (por ejemplo, datos propios o recursos de un comercio administrado).

Tener un rol no significa tener acceso ilimitado a todos los recursos del sistema.

## Permisos identificados hasta ahora

| Código de referencia | Acción | Contexto conocido | Estado |
|---|---|---|---|
| CUENTA_GESTIONAR | Gestionar funciones propias de la cuenta | Cuenta autenticada | Identificado |
| PREFERENCIAS_GESTIONAR | Gestionar preferencias propias | Cuenta autenticada | Identificado |
| FAVORITOS_GESTIONAR | Gestionar favoritos propios | Comprador | Identificado |
| COMENTARIOS_GESTIONAR_PROPIOS | Gestionar comentarios propios | Usuario autenticado | Identificado |
| CONTACTAR_VENDEDOR | Contactar a un vendedor | Comprador / usuario según regla de la función | Identificado; condiciones por precisar |

Estos códigos son etiquetas funcionales de referencia, no nombres definitivos para código ni para columnas de base de datos.

## Alcances por modalidad comercial conocidos

| Modalidad | Capacidades funcionales identificadas |
|---|---|
| Particular | Gestionar sus propias publicaciones; no dispone de catálogo ni inventario comercial. |
| Comercial | Gestionar su perfil, publicaciones y productos propios, según las funciones que se definan para su actividad. |
| Tienda | Gestionar perfil, publicaciones y productos propios; se han identificado además clientes, créditos, pagos, pedidos y estadísticas. |
| Restaurante | Gestionar funciones propias del restaurante, como menú, platos, insumos, disponibilidad, pedidos y estadísticas, según los módulos correspondientes. |

Estas capacidades describen el contexto comercial conocido. No deben interpretarse como una matriz final de permisos ni como asignaciones automáticas al rol VENDEDOR.

## Reglas de alcance conocidas

1. Las acciones sobre recursos privados deben limitarse a los recursos propios o a aquellos que la cuenta esté autorizada a administrar.
2. Los datos de una tienda no deben quedar visibles para otras tiendas por el simple hecho de que sus usuarios tengan el rol VENDEDOR.
3. La propiedad del recurso y el perfil comercial pueden restringir una acción incluso cuando la cuenta tiene el rol general necesario.
4. Los permisos se agruparán para el MVP, evitando crear un permiso independiente para cada operación técnica sin necesidad funcional.

## Matriz por completar

| Acción / grupo | Visitante | COMPRADOR | VENDEDOR | ADMINISTRADOR |
|---|---|---|---|---|
| Consultar contenido público | Permitido según reglas públicas | Por definir si existen diferencias | Por definir si existen diferencias | Por definir |
| Gestionar cuenta propia | No | Identificado | Identificado si también posee cuenta activa | Según reglas administrativas |
| Gestionar favoritos propios | No definido para visitante | Identificado | Depende de coexistencia con COMPRADOR | Pendiente |
| Gestionar recursos comerciales propios | No | No por el rol de comprador | Depende del perfil y propiedad | Pendiente |
| Administrar cuentas o recursos de terceros | No | No | No por el rol de vendedor | Pendiente de alcance |

La tabla anterior es un instrumento de trabajo. Las celdas pendientes no deben tratarse como denegaciones o autorizaciones definitivas hasta validar cada caso.

## Pendientes

- Completar permisos de cada módulo funcional.
- Determinar cuáles acciones requieren autenticación.
- Precisar si un usuario puede ejecutar acciones de comprador mientras opera como vendedor.
- Definir permisos administrativos y límites de supervisión.
- Revisar acciones que dependen del perfil comercial y no solo del rol.

**Fecha:** 2026-12-07.