# Matriz de trazabilidad

| ID | Requisito | Implementación prevista | Verificación |
|---|---|---|---|
| RF-01 | Landing | `features/home` | Smoke de `/` y CTA |
| RF-02 | Login → perfil | `features/auth` | Integración de login |
| RF-03 | Catálogo y búsqueda por título | `features/books` | Unit de filtro e integración |
| RF-04 | Detalle y alta en carrito | `features/books`, `features/cart` | Flujo catálogo → detalle → carrito |
| RF-05 | Carrito compartido | `features/cart`, layout de compra | Estado compartido y eliminación |
| RF-06 | Checkout protegido | `features/checkout`, `ProtectedRoute` | Guarda y resumen |
| RF-07 | Pago en orden exacto | `features/checkout` | Espías de alerta, vaciado y navegación |
| RF-08 | Perfil y cinco pedidos | `features/profile` | Límite y orden de pedidos |
| RNF-01 | ES/EN | `locales`, proveedor i18n | Cambio de idioma |
| RNF-02 | EUR | utilidad de moneda | Formato de precios |
| RNF-03 | Hooks y componentes | contextos, hooks y componentes | Auditoría de rúbrica |
| RNF-04 | IA y evidencia | CSS, mocks y log | Revisión del registro |
| RNF-05 | Diseño aprobado | Stitch + gate humano | Estado en `docs/design/stitch.md` |
| RNF-06 | Sin backend | mocks locales | Revisión de imports y red |
