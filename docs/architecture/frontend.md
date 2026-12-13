# Arquitectura frontend

La SPA usa una arquitectura orientada a funcionalidades. `src/app` compone proveedores y rutas; `features` contiene páginas y lógica de negocio; `components` y `layouts` reúnen piezas compartidas; `context` mantiene estado transversal; `locales` contiene ES/EN; `tests` concentra la configuración común.

## Decisiones

- React y JavaScript con componentes funcionales.
- React Router DOM 6.30.6; la rama mayor 6 es una exigencia del enunciado.
- Alias `@/` configurado en Vite y `jsconfig.json`.
- Español como idioma inicial e inglés como alternativa.
- `ShoppingLayout` agrupa catálogo y detalle para alojar un único carrito compartido.
- `ProtectedRoute` protege checkout y perfil desde el primer gate de rutas.
- Los estilos actuales son estructurales y provisionales; no representan el diseño final de Stitch.

## Dependencias entre capas

Las páginas componen componentes. Los componentes consumen hooks y contextos. Los mocks y servicios locales no importan componentes. No se crea cliente HTTP ni contrato backend en Actividad 1.
