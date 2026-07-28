---
name: implementation-planner
description: Utiliza esta habilidad cuando el usuario solicite un plan de accion, una hoja de ruta, o dividir el desarrollo de la aplicacion en pasos estructurados tras haber definido la documentacion base.
---
# Objetivo
Crear un Plan de Implementacion secuencial y atomico.

# Instrucciones
1. Analiza todos los documentos de contexto generados previamente (PRD, TRD, UX, Backend).
2. Desglosa el desarrollo en modulos logicos identificando dependencias criticas.
3. Genera un documento Markdown con casillas de verificacion, dividiendo el trabajo en fases estrictas e indicando que documento debe consultarse en cada tarea. Guárdalo OBLIGATORIAMENTE en la carpeta `.agents/planner/` del proyecto (créala si no existe).

# Convenciones de Implementación (OBLIGATORIAS)
- **Mentalidad DRY:** Las primeras tareas del plan backend deben incluir siempre la creación de "Clases Base" genéricas (para Puertos, Adaptadores, Casos de Uso y Controladores) antes de implementar lógica específica.
- **Diseño RESTful y Nomenclatura:** Las tareas de esquemas de BD deben respetar PKs `SERIAL` y FKs sin sufijo `_id`. Las tareas de APIs deben usar rutas basadas en sustantivos.

# Restricciones
- No asumas dependencias imposibles (ej. frontend consumiendo endpoints no planificados).
- Omite preambulos conversacionales.

# Flujo Recomendado
Cuando una tarea o módulo haya finalizado en código, recomienda al usuario invocar la habilidad **qa-auditor** para que genere las pruebas automatizadas (unitarias, integración o colecciones de Postman/Bruno) que demuestren que los requerimientos se cumplieron.