# Arquitectura de agentes

El agente principal es el único integrador. Los agentes especializados producen análisis o cambios acotados; QA revisa de forma independiente y DevOps publica solo después del gate.

Las configuraciones ejecutables viven localmente en `.codex/`, `.agents/` y `AGENTS.md`. Están excluidas mediante `.gitignore` por decisión del Grupo 40; este documento conserva únicamente la arquitectura del proceso académico.

```text
Grupo 40 (aprobaciones)
        |
Orquestador / integrador
  |-- Requirements
  |-- Architecture
  |-- Frontend
  |-- UI/UX (solo diseños aprobados)
  |-- Mock Data
  |-- QA
  `-- DevOps (sin producción automática)
```

## Flujo

1. Requirements valida alcance y criterios.
2. Architecture delimita archivos y contratos.
3. Frontend, UI/UX o Mock Data implementan tareas sin solapamiento.
4. El orquestador integra y actualiza la evidencia.
5. QA ejecuta la revisión y los controles.
6. DevOps crea un commit convencional y verifica el push.
7. El siguiente gate empieza solo con el anterior en verde.

Los agentes heredan los permisos del proceso principal. Sus instrucciones reducen el alcance, pero no sustituyen los controles de permisos de Codex.
