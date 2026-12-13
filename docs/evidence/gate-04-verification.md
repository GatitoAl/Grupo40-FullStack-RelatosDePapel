# Verificación del gate 4

Fecha: 2026-12-12
Entorno: Node.js 26.15.0, npm 11.21.3

## Controles automatizados

- `npm run lint`: aprobado.
- `npm run test:run`: 3 archivos, 8 pruebas aprobadas.
- `npm run build`: aprobado; 74 módulos transformados.
- No se ejecutó despliegue de producción.

## Recorrido funcional observado

1. Landing pública y acceso al catálogo.
2. Catálogo con ocho mocks, búsqueda exclusiva por título y EUR.
3. Detalle con alta al carrito compartido.
4. Checkout anónimo redirigido al login.
5. Login simulado redirigido siempre al perfil.
6. Perfil limitado a los cinco pedidos más recientes.
7. Checkout autenticado: alerta visible, vaciado del carrito y regreso a `/books`.
8. Cambio ES/EN sin perder ruta ni sesión.

La interfaz observada es provisional. El sistema visual definitivo continúa bloqueado hasta aprobación del Grupo 40.
