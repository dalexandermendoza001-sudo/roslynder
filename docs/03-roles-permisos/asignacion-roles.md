# 03.3 — Asignación y ciclo de vida de roles

## Objetivo

Definir bajo qué eventos una cuenta obtiene, conserva o deja de tener un rol. Este documento registra las decisiones conocidas y separa expresamente los puntos que requieren confirmación.

## COMPRADOR

- La asignación de COMPRADOR está prevista al activar la cuenta después de completar la verificación requerida.
- El rol no debe confundirse con el estado de cuenta: una cuenta bloqueada o suspendida conserva la asignación de sus roles.

**Estado:** decisión conocida; validar el flujo completo junto con el registro y la activación de cuenta.

## VENDEDOR

- La cuenta puede combinar COMPRADOR y VENDEDOR.
- El rol VENDEDOR está relacionado con la habilitación de la actividad comercial y con un perfil comercial.
- La cuenta no debe recibir permisos de administración de catálogo o inventario por el simple hecho de ser COMPRADOR.

### Diferencia pendiente de resolver

En el historial del proyecto aparecen dos formulaciones:
1. El usuario inicia la actividad mediante una acción como «Quiero vender» y el proceso de perfil comercial.
2. La creación del primer producto habilita la capacidad de vendedor.

No se debe asumir que ambas reglas son equivalentes. Hay que decidir si:
- «Quiero vender» inicia una solicitud o proceso y el rol se asigna al crear el perfil;
- el rol se asigna únicamente al crear el primer producto; o
- existe otro evento explícito que debe definirse.

Hasta validar este punto, el evento de asignación queda **pendiente**.

## ADMINISTRADOR

- No se obtiene mediante el registro público.
- La asignación es administrativa y la realiza un administrador autorizado.
- Para el MVP se ha considerado la existencia de un administrador inicial.

**Pendiente:** definir cómo se asigna el primer administrador y qué controles aplican a posteriores asignaciones.

## Conservación y retiro de roles

Reglas conocidas:
- Bloquear o suspender una cuenta no elimina sus roles.
- Cerrar una sesión no cambia los roles ni los permisos asociados a la cuenta.
- El cambio de estado de cuenta y la gestión de roles son procesos distintos.

Pendiente:
- Definir qué ocurre con VENDEDOR cuando se desactiva o elimina un perfil comercial.
- Definir el proceso para retirar un rol asignado por error o por decisión administrativa.
- Definir trazabilidad y notificación de cambios de rol.

## Fuera de alcance

No se define aquí la estructura de tablas, claves, tokens, middleware ni implementación técnica. Esos aspectos corresponden a las fases posteriores.

**Fecha:** 2026-12-07.