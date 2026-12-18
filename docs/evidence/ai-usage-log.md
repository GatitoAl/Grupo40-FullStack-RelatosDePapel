# Registro de uso de IA

Las cifras son estimaciones retrospectivas, no mediciones automáticas. Las líneas acumuladas combinan código y datos de prueba; excluyen `package-lock.json`. Los porcentajes se basan en una revisión cualitativa de 20 interacciones de la sesión de catálogo/UX del 17–18 de diciembre, no en una evaluación estadística.

| Fecha | Gate | Prompt o tarea | Resultado real | Corrección humana / control | Líneas IA aprox. | Tiempo ahorrado aprox. |
|---|---|---|---|---|---:|---:|
| 2026-12-12 | 0 | Revisar prompts, enunciado y crear arquitectura de agentes/skills | Alcance normalizado, trazabilidad, proyecto Stitch privado y configuración inicial | Dos revisores especializados confirmaron el alcance; se corrigió la compatibilidad de Node y se mantuvo el gate de diseño | 382 | 2 h |
| 2026-12-12 | 1 | Inicializar React y Vite con el entorno estable más reciente | Base React 19.3.1, Vite 8.4.2 y Node 26.15.0; lint, build y arranque local verificados | Se retiraron agentes/skills del árbol Git por decisión del equipo y se conservan solo localmente | 264 | 1 h |
| 2026-12-12 | 2 | Crear arquitectura SPA, rutas, protección de acceso, i18n y pruebas base | Siete rutas React Router v6, layouts, contexto de sesión, ES/EN y tres pruebas de navegación | Lint, 3/3 pruebas y build ejecutados con Node 26.15.0; se documentó el riesgo conocido de Router v6 exigido por el enunciado | 689 | 1.5 h |
| 2026-12-12 | 3 | Generar mocks y construir catálogo, búsqueda, detalle y carrito compartido | Ocho libros locales, búsqueda exclusiva por título, precios EUR, persistencia local y gestión de cantidades | Lint, 5/5 pruebas y build ejecutados con Node 26.15.0; no se incorporó backend ni diseño definitivo | 837 | 2 h |
| 2026-12-12 | 4 | Completar login, rutas protegidas, perfil y checkout | Sesión simulada persistente, cinco pedidos recientes y secuencia alerta → vaciado → catálogo | Lint, 8/8 pruebas, build y recorrido visual de seis vistas con Node 26.15.0; datos y pagos permanecen locales | 631 | 2.5 h |
| 2026-12-12 | 5 | Auditar rúbrica, accesibilidad funcional y conservación de estado ES/EN | Cobertura de eliminación, idioma, sesión y carrito; matriz final de 14 criterios | Lint, 9/9 pruebas y build aprobados; auditoría confirma 21 componentes y ausencia de backend | 18 | 0.5 h |
| 2026-12-12 | 6, revisión visual | Generar las seis pantallas con la propuesta editorial v1 aprobada y revisar la coherencia del flujo | Seis maquetas de escritorio organizadas en Stitch y galería de capturas para el Grupo 40 | Se revisó la legibilidad del detalle con el carrito abierto y se corrigió el texto del pago simulado. La integración espera la revisión del grupo | 0 en React | Incluido en la estimación de integración |
| 2026-12-13 | 6, integración | Trasladar las seis pantallas revisadas al frontend conservando el flujo académico | Diseño editorial, recursos locales, carrito lateral en escritorio y diálogo en móvil | Se corrigió el fondo del detalle, el orden del formulario móvil y la navegación al salir del perfil. Lint, 11/11 pruebas y compilación aprobados con Node 26.15.0 | ≈1.320 líneas añadidas en `src/` | ≈6 h |
| 2026-12-17 | 7, datos de prueba | Ampliar el catálogo a 500 libros reales, con categorías, paginación y portadas reutilizadas | `books.json` contiene 500 libros (492 obras con fuente Open Library), descripciones bilingües y datos para búsqueda y filtros | Se revisó la repetición de títulos, se conservaron las portadas locales y se probaron filtros, paginación y búsqueda | ≈9.574 líneas de datos en `books.json` | ≈2,5 h |
| 2026-12-18 | 7, inventario | Excluir del catálogo libros cuyo stock llega a cero | El filtro de disponibilidad se aplica antes de contar y paginar resultados; se añadieron pruebas | Pruebas de catálogo, lint y build | ≈35 | ≈0,5 h |
| 2026-12-18 | 7, pedidos demo | Inicializar siete pedidos, ordenarlos por fecha y conservar nuevas compras | La cuenta demo completa pedidos faltantes; el perfil muestra cinco por página y permite consultar el resto | Se probaron historial local existente, orden descendente y creación dinámica tras checkout | ≈100 | ≈0,75 h |

## Prompts y resultados para la presentación

### Estilos CSS y diseño visual

La transcripción literal del prompt de Stitch no quedó guardada en el repositorio. La siguiente es una **síntesis del encargo documentado**, no una cita textual:

> Crear seis pantallas coherentes para la tienda editorial «Relatos de Papel» (inicio, login, catálogo, detalle, checkout y perfil), siguiendo la propuesta editorial aprobada, con diseño adaptable y carrito compartido; mantener el checkout como simulación y excluir pagos reales y funciones fuera de la Actividad 1.

**Resultado:** seis maquetas en Stitch integradas en React; recursos locales, carrito lateral en escritorio y diálogo en móvil. Se revisaron anchos de 390, 768 y 1440 px. La propuesta fue revisada por el grupo y adaptada manualmente; la evidencia de pantallas y validación está en [estado del diseño](../design/stitch.md).


## Evaluación de respuestas

- **Correctas o parcialmente correctas: 80 % (16/20).**
- **Incorrectas o que requirieron una corrección material: 20 % (4/20).**
- La revisión cualitativa cubre las 20 interacciones de la sesión de catálogo/UX del 17–18 de diciembre. Los casos de corrección incluyeron títulos mock repetitivos, un scroll interno rechazado, títulos bilingües que se revirtieron y descripciones inicialmente separadas del catálogo. «Incorrecta» aquí significa que hizo falta retrabajo material o que el resultado no coincidió con la preferencia del usuario; no es una tasa de error automatizada.

## Métricas acumuladas

- Respuestas correctas o parcialmente correctas: 80 %; incorrectas o con corrección material: 20 % (muestra cualitativa de 20 interacciones).
- Líneas aproximadas de código y datos generadas: **≈13.850 acumuladas**, incluyendo el registro histórico (2.821), la integración visual (≈1.320), el archivo actual del catálogo (9.574) y los cambios recientes de inventario y pedidos (≈135). No equivale al número de líneas únicas presentes hoy.
- Tiempo ahorrado estimado: **≈19,25 horas**, incluyendo las 9,5 h registradas hasta el gate 5 y estimaciones posteriores para diseño/integración, catálogo y cambios funcionales. No se usó un cronómetro; es una comparación aproximada con implementación manual.
