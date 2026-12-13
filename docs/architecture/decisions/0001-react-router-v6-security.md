# ADR-0001 — React Router v6 y advisories de npm

## Estado

Aceptada como restricción académica, 12 de diciembre de 2026.

## Contexto

El enunciado exige React Router v6. La última versión disponible de esa rama es 6.30.6. `npm audit` informa una vulnerabilidad alta y una moderada en `react-router`; las correcciones publicadas requieren migrar a React Router v7, lo que incumpliría la actividad.

La auditoría del 12 de diciembre de 2026 agrupa avisos sobre redirecciones manipuladas, hidratación SSR, tabulaciones en `redirect()` y complejidad de patrones de rutas. Ninguno se corrige dentro de la rama v6.

## Decisión

Mantener `react-router-dom@6.30.6` y documentar la excepción. La SPA usa rutas estáticas internas, no SSR/hydration de React Router, no acepta destinos externos en `navigate` o `Link` y no construye patrones de rutas desde entradas del usuario.

## Consecuencia

El quality gate puede terminar con lint, tests y build en verde, pero `npm audit` conserva dos advisories hasta que el requisito académico permita React Router v7. No se ejecutará `npm audit fix --force` porque cambiaría la versión mayor y el comportamiento evaluado.
