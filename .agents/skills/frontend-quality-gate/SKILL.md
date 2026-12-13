---
name: frontend-quality-gate
description: Verifica un gate frontend de Relatos de Papel con lint, pruebas, build y flujos académicos antes de commit o push.
---

# Quality gate frontend

Ejecuta los controles disponibles en este orden:

1. Revisa el diff y el alcance con `docs/requirements/acceptance-criteria.md`.
2. Ejecuta `npm run lint`.
3. Ejecuta `npm run test:run` cuando exista la suite.
4. Ejecuta `npm run build`.
5. Para gates funcionales, verifica rutas, guardas, carrito, pago, ES/EN y EUR.

Reporta fallos reales y detén el push si un control aplicable falla. No declares una prueba que no se ejecutó.
