---
name: git-phase-gates
description: Cierra y publica fases incrementales de Relatos de Papel con validación, commits convencionales, push sin fuerza y verificación del SHA remoto.
---

# Gates Git por fases

Antes de versionar:

- Confirma que el gate actual está definido en `docs/planning/implementation-plan.md`.
- Ejecuta el quality gate aplicable y revisa `git diff` y archivos no rastreados.
- Actualiza evidencia y documentación afectadas.
- Crea un commit convencional pequeño; nunca uses force-push.
- Publica en la rama prevista y compara el SHA local con el remoto.
- No realices despliegue de producción: requiere una autorización independiente.
