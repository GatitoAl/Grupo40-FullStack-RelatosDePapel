# Auditoría inicial del entorno

Fecha: 12 de diciembre de 2026. Equipo: macOS Darwin 25.6.0, Apple Silicon arm64.

| Herramienta | Detectado | Decisión inicial |
|---|---:|---|
| Node.js del usuario | 20.11.1 | No modificar globalmente; es insuficiente para asumir compatibilidad con Vite actual. |
| Node.js del runtime de trabajo | 24.22.3 | Usar para instalación y validación local del proyecto. |
| npm | 10.9.0 | Usar con Node 24 mediante el runtime de trabajo. |
| Git | 2.50.1 | Compatible. |
| Vercel CLI | 37.4.0 | No usar para desplegar sin autorización. |
| GitHub CLI | No instalado | Git sobre HTTPS es suficiente para este gate. |
| NVM/FNM/Volta | No detectados | Declarar versión en `.nvmrc`; no instalar herramientas globales sin permiso. |

El remoto de GitHub existe y no contenía referencias ni commits al iniciar. Se clonó como repositorio vacío y se preservó su rama `main`.
