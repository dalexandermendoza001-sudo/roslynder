# 03.1 — Catálogo de roles

## Objetivo

Identificar los roles que puede tener una cuenta y delimitar su propósito general, sin confundirlos con el perfil comercial ni con el estado de cuenta.

## Roles identificados

| Rol | Propósito general | Estado de definición |
|---|---|---|
| COMPRADOR | Participar en las funciones de compra e interacción que requieren una cuenta. | Identificado |
| VENDEDOR | Gestionar la actividad de venta que ROSLYNDER habilita para la cuenta, dentro del perfil comercial correspondiente. | Identificado; asignación por validar |
| ADMINISTRADOR | Realizar funciones administrativas de control y gestión del sistema. | Identificado; alcance detallado pendiente |

## Reglas conocidas

1. Una cuenta puede tener más de un rol.
2. COMPRADOR y VENDEDOR pueden coexistir en una misma cuenta.
3. El rol representa capacidades generales; no describe el tipo de negocio.
4. Particular, comercial, tienda y restaurante son modalidades o tipos de perfil comercial, no roles.
5. El estado de cuenta es independiente de los roles.
6. El visitante no es un rol de cuenta. Puede acceder únicamente a las funciones públicas que el sistema permita.

## Distinciones importantes

| Concepto | Responde a | Ejemplo |
|---|---|---|
| Cuenta | ¿Quién accede al sistema? | Una cuenta registrada |
| Estado | ¿En qué condición está la cuenta? | Activa o bloqueada |
| Rol | ¿Qué capacidades generales tiene? | COMPRADOR o VENDEDOR |
| Permiso | ¿Qué acción concreta puede ejecutar? | Gestionar sus favoritos |
| Perfil comercial | ¿Bajo qué modalidad participa comercialmente? | Particular o restaurante |

## Fuera de alcance de este documento

Este catálogo no define:
- tablas o estructuras de base de datos;
- nombres técnicos definitivos de columnas;
- implementación de middleware o políticas;
- la lista completa de permisos;
- los flujos detallados de creación de perfiles comerciales.

## Pendientes

- Confirmar el evento exacto que habilita el rol VENDEDOR.
- Precisar si existen condiciones para conservar o retirar el rol VENDEDOR cuando un perfil comercial se desactiva.
- Definir el alcance administrativo del rol ADMINISTRADOR para el MVP.

**Fecha:** 2026-12-07.