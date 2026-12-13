# Criterios de aceptación

1. La landing pública carga en `/` y enlaza al catálogo.
2. El login simulado correcto navega siempre a `/profile`; no existe ruta ni enlace de registro.
3. El catálogo muestra mocks y filtra únicamente por título, sin acción de añadir al carrito.
4. Cada tarjeta navega al detalle correcto.
5. Solo el detalle permite añadir un libro al carrito.
6. Catálogo y detalle comparten el mismo estado y acceso al carrito; se puede eliminar un elemento.
7. Un usuario anónimo que intenta abrir `/checkout` o `/profile` es redirigido a `/login`.
8. Checkout autenticado muestra el resumen y ejecuta `window.alert()` → vaciar carrito → navegar a `/books`.
9. Perfil muestra datos mock y como máximo los cinco pedidos más recientes.
10. Cambiar entre ES y EN actualiza las cadenas principales sin perder sesión, carrito ni ruta.
11. Precios, subtotales y total usan formato EUR.
12. Hay al menos diez componentes funcionales, seis rutas de negocio, `useState`, `useEffect`, `useContext` y un custom hook consumido.
13. `npm run lint`, `npm run test:run` y `npm run build` finalizan correctamente antes de cada push funcional.
14. No hay código de backend, cliente HTTP, registro, pagos reales ni funciones futuras fuera de alcance.
