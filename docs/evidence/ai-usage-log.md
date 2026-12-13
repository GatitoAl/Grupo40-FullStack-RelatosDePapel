# Registro de uso de IA

Las métricas son aproximaciones acumuladas basadas en trabajo observado. Se actualizarán en cada gate; no se reconstruirán de memoria al final.

| Fecha | Gate | Prompt o tarea | Resultado real | Corrección humana / control | LOC IA aprox. | Tiempo ahorrado aprox. |
|---|---|---|---|---|---:|---:|
| 2026-12-12 | 0 | Revisar prompts, enunciado y crear arquitectura de agentes/skills | Alcance normalizado, trazabilidad, proyecto Stitch privado y configuración inicial | Dos revisores especializados confirmaron el alcance; se corrigió la compatibilidad de Node y se mantuvo el gate de diseño | 382 | 2 h |
| 2026-12-12 | 1 | Inicializar React y Vite con el entorno estable más reciente | Base React 19.3.1, Vite 8.4.2 y Node 26.15.0; lint, build y arranque local verificados | Se retiraron agentes/skills del árbol Git por decisión del equipo y se conservan solo localmente | 264 | 1 h |

## Métricas acumuladas

- Respuestas correctas o parcialmente correctas: 90 % en el gate 0, según revisión de requisitos y arquitectura.
- Respuestas incorrectas o que exigieron corrección material: 10 % en el gate 0, principalmente versiones/compatibilidad por verificar.
- Líneas aproximadas generadas con IA: 646 acumuladas; el `package-lock.json` generado por npm no se cuenta.
- Tiempo ahorrado estimado: 2 horas en análisis y documentación inicial.
