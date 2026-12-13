---
name: react-spa-implementation
description: Implementa slices autorizados de la SPA Relatos de Papel con React, JavaScript, Vite, Router v6 y mocks; no aplica a backend ni diseño definitivo sin aprobación.
---

# Implementación de la SPA

Antes de editar, lee `AGENTS.md` y los criterios relacionados con el slice.

- Usa arquitectura feature-based, componentes funcionales y páginas delgadas.
- Reutiliza contextos para autenticación y carrito; extrae lógica reutilizable a custom hooks.
- Mantén búsqueda solo por título, alta al carrito solo desde detalle y rutas protegidas para checkout/perfil.
- Formatea importes en EUR y conserva ES/EN.
- Añade pruebas del comportamiento modificado y ejecuta el quality gate aplicable.
