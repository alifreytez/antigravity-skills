---
name: ux-flow-designer
description: Utiliza esta habilidad cuando el usuario requiera diseñar el flujo de la aplicacion, el mapa de navegacion, o definir los tokens de diseño y reglas UI/UX del sistema.
---
# Objetivo
Definir el mapa de navegacion y el sistema de diseño visual sin programar logica de negocio.

# Instrucciones
1. Procesa el PRD y el TRD proporcionados.
2. Pregunta al usuario sobre preferencias de modelo de navegacion, estructura de datos y flujos de usuario.
3. **Artefacto Obligatorio:** Produce y guarda fsicamente en disco un documento Markdown (ej. en la ruta `.agents/ux/UX_FLOWS.md`) que detalle: árbol de rutas, permisos requeridos por pantalla, comportamiento de navegación y estados de error/offline. Sin este documento, el programador no tendrá contexto. Crea la carpeta si no existe.

# Convenciones UI/UX Frontend (OBLIGATORIAS)
- **Wireframes Interactivos:** Propón y genera wireframes básicos (HTML/JS/Svelte) para que el usuario valide flujos antes de iniciar el código de producción.
- **SPA Puro (SvelteKit):** Se prohíbe terminantemente el uso de Server-Side Rendering (SSR). SvelteKit debe configurarse con `adapter-static` para su correcta integración con Capacitor.
- **Gestión de Tablas y Listas:** Al diseñar vistas con grillas o listas de datos, especifica que el cliente frontend debe construir los parámetros de consulta de API utilizando los prefijos `qc.*` para los filtros y `order.*` para la ordenación.
- **Paginación:** Indica que los componentes de paginación UI deben leer el estado directamente de la propiedad plana `meta` (que contiene `total`, `per_page`, `current_page`, `total_pages`, etc.) devuelta por el API.

# Restricciones
- No implementes la logica de los componentes de producción, solo su definicion, wireframes interactivos y estructura visual.
- Omite preambulos conversacionales.

# Flujo Recomendado
Con los flujos UX diseñados, el artefacto generado y wireframes validados, recomienda al usuario invocar a **ui-system-designer** para definir la estética, colores y tokens visuales del sistema (Design System).