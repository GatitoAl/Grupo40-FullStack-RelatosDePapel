# Relatos de Papel — instrucciones del repositorio

## Fuentes de verdad

Aplica esta prioridad cuando haya contradicciones:

1. `docs/requirements/activity-01.md`, derivado del enunciado oficial `DWFS_CHECKED_ACT_1.docx`.
2. `docs/requirements/acceptance-criteria.md` y `docs/requirements/traceability-matrix.md`.
3. Decisiones aprobadas y registradas por el Grupo 40.
4. Diseños aprobados en Google Stitch.
5. Propuestas técnicas de los agentes.

No inventes requisitos si falta una fuente. Registra la incertidumbre y pide una decisión solo cuando cambie materialmente el resultado.

## Alcance obligatorio

- Actividad 1 es exclusivamente frontend: React, JavaScript, Vite, React Router DOM v6 y mocks locales.
- Las seis vistas son landing, login, catálogo, detalle, checkout y perfil. El carrito es un componente compartido en catálogo y detalle, no una ruta adicional obligatoria.
- Catálogo: búsqueda solo por título; las tarjetas solo navegan al detalle.
- Detalle: único lugar desde el que se puede añadir al carrito.
- Login correcto: redirige siempre a `/profile`.
- Checkout y perfil: rutas protegidas.
- Pago simulado: `window.alert()` → vaciar carrito → redirigir a `/books`, en ese orden.
- Perfil: mostrar como máximo los últimos cinco pedidos.
- Moneda: EUR. Idiomas: español predeterminado e inglés.
- No implementar backend, HTTP, registro, recuperación de contraseña, pagos reales, cupones, reseñas, biblioteca digital, posventa ni backoffice.
- No integrar una identidad visual definitiva hasta que el Grupo 40 apruebe la propuesta de Stitch.
- No desplegar en producción sin autorización expresa posterior.

## Arquitectura y calidad

- Usa arquitectura orientada a funcionalidades y componentes funcionales.
- Mantén páginas delgadas; ubica estado compartido en contextos y lógica reutilizable en custom hooks.
- Cumple al menos 10 componentes funcionales y uso real de `useState`, `useEffect`, `useContext` y un custom hook.
- No introduzcas TypeScript, Next.js, componentes de clase ni clientes HTTP anticipados.
- Antes de cada commit ejecuta los controles aplicables: `npm run lint`, `npm run test:run` y `npm run build`.
- Conserva cambios ajenos, evita force-push y verifica que el SHA publicado coincide con el local.

## Orquestación

Usa los agentes de `.codex/agents/` para tareas independientes y acotadas:

- `requirements`: alcance, rúbrica y criterios de aceptación.
- `architecture`: estructura, contratos internos y dependencias.
- `frontend`: implementación React autorizada.
- `ui_ux`: adaptación de diseños aprobados; no decide el diseño definitivo.
- `mock_data`: datos ficticios, EUR y ausencia de datos personales reales.
- `qa`: revisión independiente, pruebas y trazabilidad.
- `devops`: entorno, commits, push y preparación de despliegue.

Evita que varios agentes editen el mismo archivo a la vez. El agente principal integra los resultados y aplica el quality gate.

## Evidencia académica

Actualiza `docs/evidence/ai-usage-log.md` en cada fase con prompts, resultado real, correcciones, líneas aproximadas y tiempo estimado. No inventes métricas retrospectivas.
