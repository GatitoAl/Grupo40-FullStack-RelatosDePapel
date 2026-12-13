# Auditoría de rúbrica — gate 5

Fecha: 2026-12-12

| Criterio | Evidencia | Estado |
|---|---|---|
| Seis vistas | Landing, login, catálogo, detalle, checkout y perfil recorridos localmente | Cumple |
| React funcional | 21 componentes funcionales detectados | Cumple |
| JSX | Implementación completa en `.jsx` | Cumple |
| Estado y efectos | `useState`, `useEffect` y `useContext` consumidos | Cumple |
| Hook propio | `useBookSearch` consumido por catálogo | Cumple |
| React Router v6 | Siete rutas con anidación y protección | Cumple con excepción documentada |
| Mocks locales | Ocho libros, usuario y siete pedidos en módulos JS | Cumple |
| Búsqueda | Filtra solo por título; prueba automatizada | Cumple |
| Carrito | Compartido, persistente, cantidades y eliminación | Cumple |
| Login | Sesión simulada y navegación fija a `/profile` | Cumple |
| Pago | Alerta → vaciado → `/books`, probado y observado | Cumple |
| Perfil | Solo los cinco pedidos más recientes | Cumple |
| ES/EN y EUR | Estado preservado al cambiar idioma; moneda EUR | Cumple |
| Sin backend | Sin `fetch`, Axios, API, servidor ni SDK de base de datos | Cumple |

## Quality gate final

- Node.js 26.15.0 y npm 11.21.3.
- Lint aprobado.
- 3 archivos de prueba; 9 pruebas aprobadas.
- Build aprobado; 74 módulos transformados.
- `npm audit`: una vulnerabilidad alta y una moderada heredadas de React Router v6. La corrección fuerza v7 y se mantiene bloqueada por el requisito académico; mitigación en ADR-0001.
- Agentes, skills y `AGENTS.md` confirmados fuera del índice Git mediante reglas explícitas de `.gitignore`.
- Sin despliegue de producción.
