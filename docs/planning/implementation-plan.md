# Plan incremental

| Gate | Entregable | Control antes de publicar | Estado |
|---|---|---|---|
| 0 | Requisitos, agentes, skills, trazabilidad y conexión Stitch | Validación de skills y revisión del diff | Completado |
| 1 | Proyecto React + Vite base | Lint y build | Completado |
| 2 | Arquitectura, router v6, providers e i18n | Lint, tests aplicables y build | Completado |
| 3 | Mocks, catálogo, búsqueda, detalle y carrito | Pruebas unitarias e integración | Completado |
| 4 | Login, rutas protegidas, perfil y checkout | Flujos protegidos y secuencia de pago | Completado |
| 5 | Cobertura académica, accesibilidad y responsive provisional | Auditoría completa de rúbrica | Completado |
| 6 | Integración visual Stitch | Aprobación del Grupo 40, verificación responsive y funcional | Completado |
| 7 | Preparación de entrega y Vercel | Autorización explícita antes de producción | No iniciado |

Cada gate termina con un commit convencional y un push verificado. Un fallo detiene la publicación de ese gate, no se oculta ni se salta.
