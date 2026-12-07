# 03 — Roles y permisos

## Propósito

Definir qué tipos de participación existen en ROSLYNDER, qué acciones puede realizar cada cuenta y bajo qué límites de acceso. Este módulo establece reglas funcionales; no define todavía tablas, relaciones físicas ni mecanismos técnicos.

## Documentos del módulo

1. [Catálogo de roles](./catalogo-roles.md)
2. [Matriz de permisos](./matriz-permisos.md)
3. [Asignación y ciclo de vida de roles](./asignacion-roles.md)
4. [Reglas de acceso y alcance](./reglas-acceso-y-alcance.md)

## Conceptos que deben mantenerse separados

- **Cuenta:** identidad registrada en ROSLYNDER.
- **Estado de cuenta:** condición que determina si la cuenta puede acceder (por ejemplo, pendiente de verificación, activa, bloqueada o suspendida).
- **Rol:** conjunto de capacidades generales asignadas a una cuenta.
- **Permiso:** acción concreta que el sistema puede autorizar.
- **Perfil comercial:** modalidad bajo la que una persona o negocio participa comercialmente (por ejemplo, particular, comercial, tienda o restaurante).
- **Categoría comercial:** clasificación del negocio o actividad; no constituye por sí misma un rol.

Una cuenta puede tener más de un rol. Una cuenta puede ser COMPRADOR y VENDEDOR simultáneamente.

## Alcance

Este módulo define:
- los roles reconocidos por el sistema;
- la diferencia entre roles y permisos;
- la asignación, conservación y revocación de roles;
- los límites de acceso por propiedad de los recursos y contexto comercial;
- las reglas transversales entre cuenta, rol, perfil comercial y estado.

## Decisiones conocidas

- Roles identificados: COMPRADOR, VENDEDOR y ADMINISTRADOR.
- COMPRADOR y VENDEDOR pueden coexistir en una misma cuenta.
- ADMINISTRADOR se asigna de forma administrativa; no se obtiene mediante el registro público.
- El estado de cuenta controla el acceso y no sustituye ni elimina los roles.
- Un bloqueo o suspensión no debe borrar los roles asignados.
- El visitante puede consultar contenido público, pero no es un rol almacenado en la cuenta.
- Los permisos se agruparán para el MVP; el alcance de los datos también limita lo que puede hacer cada usuario.

## Pendientes de validación

- Momento exacto en que se asigna VENDEDOR: existe una diferencia entre la decisión de habilitarlo al iniciar la creación del perfil comercial y la nota anterior que lo vincula con la creación del primer producto.
- Matriz completa de permisos por rol y perfil comercial.
- Reglas detalladas para asignar, retirar o suspender capacidades de vendedor.
- Acciones administrativas concretas y límites del ADMINISTRADOR en el MVP.
- Excepciones, conflictos y auditoría de permisos.

## Criterio documental

Los puntos identificados como pendientes no son reglas aprobadas y no deben implementarse por suposición. La definición funcional precede al análisis de datos y al diseño de base de datos.

**Fecha de creación:** 2026-12-07.
**Fuentes de contexto:** decisiones funcionales previas del proyecto ROSLYNDER y memoria del proyecto en Notion, consultada el 2026-12-07.