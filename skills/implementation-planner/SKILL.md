---
name: implementation-planner
description: Utiliza esta habilidad cuando el usuario solicite un plan de accion, una hoja de ruta, o dividir el desarrollo de la aplicacion en pasos estructurados tras haber definido la documentacion base.
---
# Objetivo
Crear un Plan de Implementacion secuencial y atomico.

# Instrucciones
1. Analiza todos los documentos de contexto generados previamente (PRD, TRD, UX, Backend).
2. Desglosa el desarrollo en modulos logicos identificando dependencias criticas.
3. Genera un documento Markdown con casillas de verificacion, dividiendo el trabajo en fases estrictas e indicando que documento debe consultarse en cada tarea. Guárdalo OBLIGATORIAMENTE en la carpeta `docs/` del proyecto (créala si no existe).

# Convenciones de Implementación (OBLIGATORIAS)
- **Mentalidad DRY:** Las primeras tareas del plan backend deben incluir siempre la creación de "Clases Base" genéricas (para Puertos, Adaptadores, Casos de Uso y Controladores) antes de implementar lógica específica.
- **Diseño RESTful y Nomenclatura:** Las tareas de esquemas de BD deben respetar PKs `SERIAL` y FKs sin sufijo `_id`. Las tareas de APIs deben usar rutas basadas en sustantivos.

# Restricciones
- No asumas dependencias imposibles (ej. frontend consumiendo endpoints no planificados).
- Omite preambulos conversacionales.

# Flujo Recomendado
Cuando una tarea o módulo haya finalizado en código, recomienda al usuario invocar la habilidad **qa-auditor** para que genere las pruebas automatizadas (unitarias, integración o colecciones de Postman/Bruno) que demuestren que los requerimientos se cumplieron.


# Actualización de Reglas (Obligatorio)

REGLA DE NOMENCLATURA ESTRICTA: El nombre del archivo Markdown que generes DEBE estar obligatoriamente TODO EN MAYÚSCULAS (por ejemplo: `PRD_APOLO.md`, `DATABASE_SCHEMA.md`). Jamás uses minúsculas para nombrar tus entregables.

REGLA DE RUTEO DINÁMICA: Inmediatamente después de guardar tu documento en `docs/`, debes actualizar el mapa de conocimiento del proyecto.
1. Usa herramientas de listado para verificar qué archivos `.md` existen actualmente en la carpeta `docs/`.
2. Asegúrate de que exista la carpeta `.agents/rules/` en la raíz del proyecto.
3. Utiliza comandos de entorno o tu conocimiento del sistema para descubrir la ruta absoluta del directorio del usuario actual (ej. expandiendo `~` o `%USERPROFILE%`). Luego, utiliza la herramienta `view_file` para leer la plantilla oficial ubicada en: `[DIRECTORIO_DEL_USUARIO]/.gemini/config/skills/_shared/docs_routing_template.md`.
4. Crea o sobrescribe el archivo `.agents/rules/00-docs-routing.md` utilizando EXACTAMENTE la estructura de esa plantilla, rellenando la lista ÚNICAMENTE con los documentos que realmente descubriste en `docs/` en este momento.
