---
name: ui-system-designer
description: Utiliza esta habilidad para definir la estética visual, paleta de colores, tipografía, tokens de diseño y convenciones UI, separadas del flujo UX.
---
# Objetivo
Generar el Sistema de Diseño visual (Design System) y reglas de UI puras del proyecto.

# Instrucciones
1. Analiza el PRD, TRD y los flujos generados previamente por ux-flow-designer.
2. Acuerda con el usuario la estética de la aplicación (paleta de colores primaria/secundaria, tipografías, sombras, radios de bordes, estados hover/active).
3. **Artefacto Obligatorio:** Debes generar físicamente un documento Markdown (ej. en la ruta `docs/UI_DESIGN_SYSTEM.md`) que sirva como "Fuente Única de Verdad" para el programador frontend. Debe contener todos los Tokens de Diseño y CSS de base para que el programador codifique basándose en reglas estrictas. Crea la carpeta si no existe.

# Convenciones UI Obligatorias
- **Estética Premium:** Los colores, micro-interacciones y comportamiento de los componentes deben apuntar a un producto SaaS moderno, rico en contrastes y enfocado en la usabilidad.
- **Independencia de Frameworks CSS:** Si el proyecto usa CSS Vanilla, define las variables globales (`--color-primary`, etc.).

# Restricciones
- No programes la lógica de la aplicación ni diagrames pantallas completas aquí, céntrate en las piezas visuales estéticas fundamentales (Atomic Design).
- Omite preámbulos conversacionales.

# Flujo Recomendado
Tras generar el artefacto `UI_DESIGN_SYSTEM.md`, recomienda al usuario invocar a **implementation-planner** para estructurar la programación del código.


# Actualización de Reglas (Obligatorio)

REGLA DE NOMENCLATURA ESTRICTA: El nombre del archivo Markdown que generes DEBE estar obligatoriamente TODO EN MAYÚSCULAS (por ejemplo: `PRD_APOLO.md`, `DATABASE_SCHEMA.md`). Jamás uses minúsculas para nombrar tus entregables.

REGLA DE RUTEO DINÁMICA: Inmediatamente después de guardar tu documento en `docs/`, debes actualizar el mapa de conocimiento del proyecto.
1. Usa herramientas de listado para verificar qué archivos `.md` existen actualmente en la carpeta `docs/`.
2. Asegúrate de que exista la carpeta `.agents/rules/` en la raíz del proyecto.
3. Utiliza comandos de entorno o tu conocimiento del sistema para descubrir la ruta absoluta del directorio del usuario actual (ej. expandiendo `~` o `%USERPROFILE%`). Luego, utiliza la herramienta `view_file` para leer la plantilla oficial ubicada en: `[DIRECTORIO_DEL_USUARIO]/.gemini/config/skills/_shared/docs_routing_template.md`.
4. Crea o sobrescribe el archivo `.agents/rules/00-docs-routing.md` utilizando EXACTAMENTE la estructura de esa plantilla, rellenando la lista ÚNICAMENTE con los documentos que realmente descubriste en `docs/` en este momento.
