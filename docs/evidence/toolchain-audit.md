# Auditoría inicial del entorno

Fecha: 12 de diciembre de 2026. Equipo: macOS Darwin 25.6.0, Apple Silicon arm64.

| Herramienta | Detectado | Decisión inicial |
|---|---:|---|
| Node.js del usuario | 20.11.1 | No modificar globalmente; está fuera del rango seleccionado. |
| Node.js seleccionado | 26.15.0 LTS | Versión estable más reciente de la rama 26; fijada en `.nvmrc`. |
| Node.js del runtime integrado | 24.22.3 | No usar como evidencia final del build. |
| npm seleccionado | 11.21.3 | Incluido con el runtime oficial Node 26.15.0 y fijado en `packageManager`. |
| Git | 2.50.1 | Compatible. |
| Vercel CLI | 37.4.0 | No usar para desplegar sin autorización. |
| GitHub CLI | No instalado | Git sobre HTTPS es suficiente para este gate. |
| NVM/FNM/Volta | No detectados | Declarar Node 26 en `.nvmrc` y usar un runtime portátil para validar sin cambios globales. |

El remoto de GitHub existe y no contenía referencias ni commits al iniciar. Se clonó como repositorio vacío y se preservó su rama `main`.
