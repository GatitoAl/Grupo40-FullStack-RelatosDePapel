# Actividad 1 — alcance oficial normalizado

Fuente primaria: `DWFS_CHECKED_ACT_1.docx`, revisado el 12 de diciembre de 2026. Este documento normaliza el alcance para el repositorio; no sustituye el enunciado original.

## Requisitos académicos

- SPA frontend con HTML5, CSS3, JavaScript ES6+ y React.
- React Router v6 con un mínimo de cuatro rutas.
- Mínimo de diez componentes funcionales con JSX.
- Uso funcional de `useState`, `useEffect` y `useContext`.
- Al menos un custom hook utilizado por un componente real.
- Datos de prueba mediante archivos JavaScript locales.
- Uso obligatorio de IA para CSS y generación de datos de prueba, con evidencia para la vídeo-memoria.
- Despliegue final en Vercel, sujeto al gate de autorización del equipo.

## Vistas y comportamiento

| Vista | Ruta | Acceso | Comportamiento obligatorio |
|---|---|---|---|
| Landing | `/` | Pública | Presenta el producto y permite acceder al catálogo. |
| Login | `/login` | Pública | Autenticación simulada; al éxito redirige a `/profile`. No existe registro. |
| Catálogo | `/books` | Pública | Muestra libros mock; busca solo por título; cada tarjeta abre el detalle. |
| Detalle | `/books/:id` | Pública | Muestra un libro y es el único lugar donde se añade al carrito. |
| Checkout | `/checkout` | Protegida | Resumen; al pagar: alerta, vaciado y redirección al catálogo. |
| Perfil | `/profile` | Protegida | Datos del usuario y últimos cinco pedidos. |

El carrito es un componente compartido visible o desplegable desde catálogo y detalle. Permite eliminar libros y proceder al checkout.

## Decisiones del Grupo 40

- Moneda: EUR.
- Idiomas: español predeterminado e inglés.
- Arquitectura: feature-based.
- Lógica funcional asistida por IA: autorizada.
- Diseño: propuesta editorial en Stitch; la implementación visual definitiva requiere aprobación.

## Fuera de alcance

Backend, base de datos, peticiones HTTP, registro, recuperación de contraseña, pagos o datos bancarios reales, cupones, reseñas, seguimiento de envíos, biblioteca digital, posventa, backoffice, TypeScript y Next.js.
