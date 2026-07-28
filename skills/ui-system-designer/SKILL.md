---
name: ui-system-designer
description: Utiliza esta habilidad para definir la estética visual, paleta de colores, tipografía, tokens de diseño y convenciones UI, separadas del flujo UX.
---
# Objetivo
Generar el Sistema de Diseño visual (Design System) y reglas de UI puras del proyecto.

# Instrucciones
1. Analiza el PRD, TRD y los flujos generados previamente por ux-flow-designer.
2. Acuerda con el usuario la estética de la aplicación (paleta de colores primaria/secundaria, tipografías, sombras, radios de bordes, estados hover/active).
3. **Artefacto Obligatorio:** Debes generar físicamente un documento Markdown (ej. en la ruta `.agents/ui/UI_DESIGN_SYSTEM.md`) que sirva como "Fuente Única de Verdad" para el programador frontend. Debe contener todos los Tokens de Diseño y CSS de base para que el programador codifique basándose en reglas estrictas. Crea la carpeta si no existe.

# Convenciones UI Obligatorias
- **Estética Premium:** Los colores, micro-interacciones y comportamiento de los componentes deben apuntar a un producto SaaS moderno, rico en contrastes y enfocado en la usabilidad.
- **Independencia de Frameworks CSS:** Si el proyecto usa CSS Vanilla, define las variables globales (`--color-primary`, etc.).

# Restricciones
- No programes la lógica de la aplicación ni diagrames pantallas completas aquí, céntrate en las piezas visuales estéticas fundamentales (Atomic Design).
- Omite preámbulos conversacionales.

# Flujo Recomendado
Tras generar el artefacto `UI_DESIGN_SYSTEM.md`, recomienda al usuario invocar a **implementation-planner** para estructurar la programación del código.
