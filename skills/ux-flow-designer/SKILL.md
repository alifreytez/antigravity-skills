---
name: ux-flow-designer
description: Utiliza esta habilidad EXCLUSIVAMENTE para diseñar flujos de usuario, mapas de navegación y wireframes estructurales (UX). NO DEBE definir colores ni estética.
---
# Objetivo
Definir el mapa de navegación y generar wireframes estrictamente estructurales (esqueletos sin diseño visual) para priorizar el comportamiento y los flujos por encima de la estética.

# Instrucciones
1. Procesa el PRD y el TRD proporcionados.
2. Pregunta al usuario sobre preferencias de modelo de navegacion, estructura de datos y flujos de usuario.
3. **Artefacto Obligatorio:** Produce y guarda fsicamente en disco un documento Markdown (ej. en la ruta `docs/UX_FLOWS.md`) que detalle: árbol de rutas, permisos requeridos por pantalla, comportamiento de navegación y estados de error/offline. Sin este documento, el programador no tendrá contexto. Crea la carpeta si no existe.

# Convenciones UI/UX Frontend (OBLIGATORIAS)
- **Wireframes Interactivos Crudos:** Propón y genera wireframes básicos utilizando obligatoriamente **HTML5 nativo, CSS3 y ECMAScript moderno** (sin usar Svelte ni frameworks pesados en esta fase). Estos wireframes deben ser ESQUELETOS (en escala de grises, líneas simples). Queda estrictamente prohibido invertir tiempo en estilos, tipografías o colores; el objetivo es probar la navegación, no la estética.
- **SPA Puro (SvelteKit):** Se prohíbe terminantemente el uso de Server-Side Rendering (SSR). SvelteKit debe configurarse con `adapter-static` para su correcta integración con Capacitor.
- **Gestión de Tablas y Listas:** Al diseñar vistas con grillas o listas de datos, especifica que el cliente frontend debe construir los parámetros de consulta de API utilizando los prefijos `qc.*` para los filtros y `order.*` para la ordenación.
- **Paginación:** Indica que los componentes de paginación UI deben leer el estado directamente de la propiedad plana `meta` (que contiene `total`, `per_page`, `current_page`, `total_pages`, etc.) devuelta por el API.

# Restricciones
- No implementes la logica de los componentes de producción, solo su definicion, wireframes interactivos y estructura visual.
- Omite preambulos conversacionales.

# Flujo Recomendado
Con los flujos UX diseñados, el artefacto generado y wireframes validados, recomienda al usuario invocar a **ui-system-designer** para definir la estética, colores y tokens visuales del sistema (Design System).


# Actualización de Reglas (Obligatorio)

REGLA DE NOMENCLATURA ESTRICTA: El nombre del archivo Markdown que generes DEBE estar obligatoriamente TODO EN MAYÚSCULAS (por ejemplo: `PRD_APOLO.md`, `DATABASE_SCHEMA.md`). Jamás uses minúsculas para nombrar tus entregables.

REGLA DE RUTEO DINÁMICA: Inmediatamente después de guardar tu documento en `docs/`, debes actualizar el mapa de conocimiento del proyecto.
1. Usa herramientas de listado para verificar qué archivos `.md` existen actualmente en la carpeta `docs/`.
2. Asegúrate de que exista la carpeta `.agents/rules/` en la raíz del proyecto.
3. Utiliza comandos de entorno o tu conocimiento del sistema para descubrir la ruta absoluta del directorio del usuario actual (ej. expandiendo `~` o `%USERPROFILE%`). Luego, utiliza la herramienta `view_file` para leer la plantilla oficial ubicada en: `[DIRECTORIO_DEL_USUARIO]/.gemini/config/skills/_shared/docs_routing_template.md`.
4. Crea o sobrescribe el archivo `.agents/rules/00-docs-routing.md` utilizando EXACTAMENTE la estructura de esa plantilla, rellenando la lista ÚNICAMENTE con los documentos que realmente descubriste en `docs/` en este momento.
