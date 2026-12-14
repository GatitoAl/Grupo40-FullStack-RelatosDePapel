# Google Stitch — estado del diseño

- Conexión: verificada el 12 de diciembre de 2026.
- Proyecto privado: `Relatos de Papel · Grupo 40 · Actividad 1`.
- Project ID: `14827602774805290132`.
- Sistema visual: `Relatos de Papel — Propuesta editorial v1`, aprobado para generar las pantallas el 12 de diciembre de 2026.
- Asset ID: `11283049055676499858`.
- Estado de las pantallas: **seis maquetas revisadas e integradas en React**.

[Proyecto de revisión en Google Stitch](https://stitch.withgoogle.com/projects/14827602774805290132)

| Pantalla | Ruta | ID en Stitch |
|---|---|---|
| Inicio | `/` | `0f4c3182136f4a19b85f111cee6a1f99` |
| Iniciar sesión | `/login` | `56e89b3bfd3a424991863b4db5929a22` |
| Catálogo | `/books` | `5b240eeed0e64ab7ae9c0d711aa83177` |
| Detalle del libro | `/books/:id` | `b253e998a4e740a7893a500f5de26654` |
| Finalizar compra | `/checkout` | `1331e818bf0248138864afc0b6ae0e45` |
| Mi perfil | `/profile` | `dc148462d5034b988712b0d97d9bc3f3` |

## Aprobación de integración

Tras la presentación de las seis maquetas, el Grupo 40 indicó «Continúa» el 13 de diciembre de 2026. Se tomó como autorización para integrar las pantallas revisadas en React con la paleta editorial aprobada. En el detalle se aplica el fondo crema, que la captura de Stitch no llegó a reflejar.

El sistema propuesto limita Stitch a las seis vistas de Actividad 1 y al carrito compartido. Excluye registro, backoffice, pagos reales y módulos futuros.

## Verificación en React

- El catálogo y el detalle usan la misma portada por libro y el mismo estado del carrito. En escritorio el panel acompaña la ficha y en móvil se abre como un diálogo con cierre por Escape.
- Las portadas y las fotografías de Stitch se empaquetan como WebP locales. Inter y Playfair Display se sirven con el frontend.
- Se comprobaron las seis vistas, el flujo de compra simulado y los cinco pedidos del perfil en el navegador. Se revisaron puntos de corte de 390, 768 y 1440 px, incluido el perfil en inglés a 390 px.
- Node 26.15.0, lint, 11 pruebas y compilación aprobados. El gate corresponde a la integración visual.
