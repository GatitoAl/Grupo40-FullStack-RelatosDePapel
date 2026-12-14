# Registro de uso de IA

Las métricas son aproximaciones acumuladas basadas en trabajo observado. Se actualizarán en cada gate; no se reconstruirán de memoria al final.

| Fecha | Gate | Prompt o tarea | Resultado real | Corrección humana / control | LOC IA aprox. | Tiempo ahorrado aprox. |
|---|---|---|---|---|---:|---:|
| 2026-12-12 | 0 | Revisar prompts, enunciado y crear arquitectura de agentes/skills | Alcance normalizado, trazabilidad, proyecto Stitch privado y configuración inicial | Dos revisores especializados confirmaron el alcance; se corrigió la compatibilidad de Node y se mantuvo el gate de diseño | 382 | 2 h |
| 2026-12-12 | 1 | Inicializar React y Vite con el entorno estable más reciente | Base React 19.3.1, Vite 8.4.2 y Node 26.15.0; lint, build y arranque local verificados | Se retiraron agentes/skills del árbol Git por decisión del equipo y se conservan solo localmente | 264 | 1 h |
| 2026-12-12 | 2 | Crear arquitectura SPA, rutas, protección de acceso, i18n y pruebas base | Siete rutas React Router v6, layouts, contexto de sesión, ES/EN y tres pruebas de navegación | Lint, 3/3 pruebas y build ejecutados con Node 26.15.0; se documentó el riesgo conocido de Router v6 exigido por el enunciado | 689 | 1.5 h |
| 2026-12-12 | 3 | Generar mocks y construir catálogo, búsqueda, detalle y carrito compartido | Ocho libros locales, búsqueda exclusiva por título, precios EUR, persistencia local y gestión de cantidades | Lint, 5/5 pruebas y build ejecutados con Node 26.15.0; no se incorporó backend ni diseño definitivo | 837 | 2 h |
| 2026-12-12 | 4 | Completar login, rutas protegidas, perfil y checkout | Sesión simulada persistente, cinco pedidos recientes y secuencia alerta → vaciado → catálogo | Lint, 8/8 pruebas, build y recorrido visual de seis vistas con Node 26.15.0; datos y pagos permanecen locales | 631 | 2.5 h |
| 2026-12-12 | 5 | Auditar rúbrica, accesibilidad funcional y conservación de estado ES/EN | Cobertura de eliminación, idioma, sesión y carrito; matriz final de 14 criterios | Lint, 9/9 pruebas y build aprobados; auditoría confirma 21 componentes y ausencia de backend | 18 | 0.5 h |
| 2026-12-12 | 6, revisión visual | Generar las seis pantallas con la propuesta editorial v1 aprobada y revisar la coherencia del flujo | Seis maquetas de escritorio organizadas en Stitch y galería de capturas para el Grupo 40 | Se revisó la legibilidad del detalle con el carrito abierto y se corrigió el texto del pago simulado. La integración espera la revisión del grupo | 0 en React | No estimado |
| 2026-12-13 | 6, integración | Trasladar las seis pantallas revisadas al frontend conservando el flujo académico | Diseño editorial, recursos locales, carrito lateral en escritorio y diálogo en móvil | Se corrigió el fondo del detalle, el orden del formulario móvil y la navegación al salir del perfil. Lint, 11/11 pruebas y compilación aprobados con Node 26.15.0 | 1.320 líneas añadidas en `src/` | No estimado |

## Métricas acumuladas

- Respuestas correctas o parcialmente correctas: 90 % en el gate 0, según revisión de requisitos y arquitectura.
- Respuestas incorrectas o que exigieron corrección material: 10 % en el gate 0, principalmente versiones/compatibilidad por verificar.
- Líneas aproximadas generadas con IA: 2.821 acumuladas; el `package-lock.json` generado por npm no se cuenta.
- Tiempo ahorrado estimado: 9,5 horas entre análisis, configuración, arquitectura, internacionalización, funciones y auditoría.
