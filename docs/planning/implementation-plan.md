# Plan incremental

| Gate | Entregable | Control antes de publicar |
|---|---|---|
| 0 | Requisitos, agentes, skills, trazabilidad y conexión Stitch | Validación de skills y revisión del diff |
| 1 | Proyecto React + Vite base | Lint y build |
| 2 | Arquitectura, router v6, providers e i18n | Lint, tests aplicables y build |
| 3 | Mocks, catálogo, búsqueda, detalle y carrito | Pruebas unitarias e integración |
| 4 | Login, rutas protegidas, perfil y checkout | Flujos protegidos y secuencia de pago |
| 5 | Cobertura académica, accesibilidad y responsive provisional | Auditoría completa de rúbrica |
| 6 | Integración visual Stitch | Aprobación previa del Grupo 40 |
| 7 | Preparación de entrega y Vercel | Autorización explícita antes de producción |

Cada gate termina con un commit convencional y un push verificado. Un fallo detiene la publicación de ese gate, no se oculta ni se salta.
