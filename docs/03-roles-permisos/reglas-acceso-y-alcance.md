# 03.4 — Reglas de acceso y alcance

## Objetivo

Establecer criterios funcionales transversales para decidir si una cuenta puede ejecutar una acción sobre un recurso.

## Regla general de autorización

La autorización de una acción debe considerar conjuntamente:
1. el estado de la cuenta;
2. los roles asignados;
3. el permiso requerido por la acción;
4. el alcance del recurso (propio, comercial o de terceros);
5. el perfil comercial y el contexto funcional, cuando corresponda.

Un rol, por sí solo, no concede acceso indiscriminado a todos los datos o recursos.

## Estado de cuenta y acceso

Los estados de cuenta identificados en el módulo de autenticación son:
- Pendiente de verificación.
- Activa.
- Bloqueada.
- Suspendida.

Reglas:
- El estado de cuenta determina si se permite el acceso autenticado.
- Una cuenta pendiente de verificación no puede iniciar sesión según el flujo definido.
- Una cuenta bloqueada tiene restringido el acceso hasta completar el desbloqueo.
- Una cuenta suspendida tiene restringido el acceso por decisión administrativa.
- Bloqueo y suspensión son condiciones distintas.
- El estado no asigna ni elimina roles.

Los detalles del flujo y de los mecanismos de seguridad permanecen documentados en Autenticación.

## Visitantes

- El visitante no es un rol almacenado.
- Puede consultar contenido que ROSLYNDER defina como público.
- No puede ejecutar acciones que requieran una cuenta autenticada.
- Cada módulo debe indicar qué consultas o interacciones son públicas y cuáles requieren autenticación.

## Propiedad y separación de datos

- Las acciones de gestión sobre publicaciones, productos y otros recursos comerciales deben limitarse a los recursos propios o administrados legítimamente por la cuenta.
- Los datos privados de una tienda deben mantenerse separados de los de otras tiendas.
- Ser VENDEDOR no permite administrar recursos de otro vendedor.
- El acceso administrativo a recursos de terceros debe definirse expresamente y no inferirse de manera ilimitada.

## Relación con perfil comercial

El perfil comercial aporta el contexto y las funciones disponibles para la actividad del usuario. No sustituye al rol ni al permiso.

Ejemplos:
- Un perfil PARTICULAR puede gestionar sus publicaciones propias sin disponer de catálogo o inventario.
- Una TIENDA puede necesitar funciones adicionales de clientes, créditos, pagos, pedidos y estadísticas.
- Un RESTAURANTE dispone de funciones específicas como menú y gestión de pedidos.

Los detalles se desarrollarán en el módulo de perfiles comerciales y en los módulos funcionales respectivos.

## Sesiones

- Para el MVP se ha definido una sola sesión activa por cuenta.
- Sustituir o cerrar una sesión no modifica estado, roles, permisos ni datos de la cuenta.
- Una sesión cerrada, expirada o invalidada no puede seguir ejecutando acciones autenticadas.

## Pendientes

- Definir con precisión qué funciones son públicas en cada módulo.
- Completar permisos por acción y perfil comercial.
- Precisar alcance administrativo, auditoría y excepciones.
- Definir cómo se comportan los accesos cuando un perfil comercial está desactivado, suspendido o en proceso de eliminación.

**Fecha:** 2026-12-07.