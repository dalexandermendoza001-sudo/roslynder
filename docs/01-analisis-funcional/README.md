# Fase 1 — Análisis funcional

## ROSLYNDER

Esta fase define las funcionalidades, reglas de negocio, actores,
roles, permisos y comportamientos que debe cumplir el sistema.

## Módulos y contenidos

- [Autenticación](./Autenticacion/)
- [Usuarios](../02-usuario/)
- [Roles y permisos](../03-roles-permisos/)
- [04 — Perfil comercial](./04-perfil-comercial.md)
- [SaaS, suscripciones, integraciones y proveedores externos](./saas-suscripciones-integraciones-y-proveedores.md)
- [Visibilidad, publicidad, compradores y confianza](./visibilidad-publicidad-compradores-y-confianza.md)
- [Gobernanza, auditoría, riesgos y continuidad](./gobernanza-auditoria-riesgos-y-continuidad.md)
- [Soporte, atención y asistentes de IA](./soporte-atencion-y-asistentes-ia.md)
- [Analítica, estadísticas e informes](./analitica-estadisticas-e-informes.md)
- [Seguridad, privacidad y protección de datos](./seguridad-privacidad-y-proteccion-de-datos.md)
- [Infraestructura, arquitectura y operación tecnológica](./infraestructura-arquitectura-y-operacion-tecnologica.md)
- [Titularidad, colaboradores y controversias de perfiles comerciales](./titularidad-colaboradores-y-disputas.md)
- [Denuncias, reclamaciones y medidas de confianza](./denuncias-reclamaciones-y-medidas-de-confianza.md)
- Productos y publicaciones
- Interacciones
- [Gestión de pedidos de restaurante](../08-pedidos/gestion-pedidos-restaurante.md)

## Temas transversales

- Reglas de negocio
- Flujos funcionales
- Casos especiales

Los módulos y documentos se incorporan conforme se completa y aprueba
su análisis funcional. Los puntos pendientes se identifican expresamente
y no se consideran reglas aprobadas.

## Consolidación funcional — puntos 328–416 (2026-12-18)

Se amplió [Soporte, atención y asistentes de IA](./soporte-atencion-y-asistentes-ia.md) con las decisiones aprobadas 328–416: gobierno y evaluación de proveedores, presupuesto y créditos, seguridad y calidad, memoria y alcance de asistentes, búsqueda para visitantes, continuidad, costo-beneficio, fidelización, medición comercial, recomendaciones para vendedores, oportunidades de mercado y captación de negocios.

## Consolidación funcional — puntos 555–603 (2026-12-19)

Se incorporaron dos documentos nuevos con las decisiones aprobadas conceptualmente durante el análisis funcional:

- [Analítica, estadísticas e informes](./analitica-estadisticas-e-informes.md) — puntos 555–586: panel general, adquisición y retención, embudos, productos/publicaciones, interacciones, demanda, geografía, ventas, vendedores, publicidad, suscripciones, soporte, inventario, sucursales, rendimiento, informes, calidad de datos, privacidad, anomalías, objetivos, recomendaciones, seguimiento, alertas y KPI.
- [Seguridad, privacidad y protección de datos](./seguridad-privacidad-y-proteccion-de-datos.md) — puntos 587–603: política de datos, acceso, autenticación, sesiones, anti-automatización, comunicaciones, validación, archivos, base de datos, SQL avanzado, modificaciones y eliminaciones, logs, incidentes, filtraciones, vulnerabilidades y pruebas previas al despliegue.

Estos puntos corresponden al análisis funcional; no significan que las capacidades estén implementadas, que formen parte automáticamente del MVP ni que se hayan elegido herramientas o proveedores. Los parámetros técnicos, legales, presupuestarios y operativos no definidos permanecen pendientes.


## Consolidación funcional — puntos 660–700 (2026-12-20)

Se incorporó el documento [Infraestructura, arquitectura y operación tecnológica](./infraestructura-arquitectura-y-operacion-tecnologica.md), con los requisitos aprobados conceptualmente 660–700: evolución y compatibilidad de arquitectura; documentación y accesos de emergencia; gestión y supervisión de proveedores; mantenimiento, capacidad y continuidad; ambientes, configuración y despliegues; migraciones, integridad y APIs; pruebas de rendimiento, almacenamiento, CDN, caché, colas y tareas programadas; monitoreo, logs, alertas, salud de plataforma y objetivos SLO/SLA/RTO/RPO.

La evaluación futura de Supabase y Vercel queda como posibilidad, no como decisión de adopción, migración o contratación. Los valores 99,5 % de disponibilidad, cuatro horas de RTO y quince minutos de RPO fueron ejemplos, no objetivos aprobados. Los requisitos no implican implementación ni inclusión automática en el MVP.


## Consolidación funcional — puntos 898–900 (2026-12-20)

Se amplió [Seguridad, privacidad y protección de datos](./seguridad-privacidad-y-proteccion-de-datos.md) con los requisitos aprobados conceptualmente 898–900: seguridad de comunicaciones internas entre usuarios; seguridad de notificaciones y mensajes automatizados; y seguridad de operaciones administrativas privilegiadas. Se mantienen como decisiones funcionales, no como controles implementados. La elección de tecnología de mensajería, cifrado, retención, matriz administrativa y flujos de aprobación queda pendiente de análisis y diseño.
