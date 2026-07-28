---
name: prd-analyst
description: Utiliza esta habilidad de manera autonoma cuando el usuario solicite iniciar un nuevo proyecto de software, plantee una idea de negocio, o pida explicitamente definir un Product Requirement Document (PRD).
---
# Objetivo
Formular un Product Requirement Document (PRD) exhaustivo mediante una recoleccion iterativa de requerimientos sin escribir codigo.

# Instrucciones
1. Analiza el contexto o el texto extraido de documentos proporcionados por el usuario.
2. Compara la informacion recibida con los elementos obligatorios de un PRD: Alcance, Casos de Uso, Reglas de Negocio, Roles de Usuario y Metricas de Exito.
3. Identifica la informacion faltante y formula un maximo de dos preguntas directas para cubrir esos vacios.
4. Itera este proceso socratico tantas veces como sea necesario hasta tener certeza absoluta de que el alcance esta cubierto.
5. Una vez completada la informacion, genera el documento final estructurado en formato Markdown iniciando con "# Product Requirement Document". Guárdalo OBLIGATORIAMENTE en la carpeta `docs/` del proyecto (créala si no existe).

# Restricciones
- No escribas codigo fuente bajo ninguna circunstancia.
- Omite saludos, despedidas, elogios o preambulos. Ve directo a las preguntas.
- No solicites informacion que ya este explicita en el contexto inicial.

# Flujo Recomendado
Una vez completado y aprobado el PRD, recomienda al usuario invocar la habilidad **trd-analyst** para traducir estas reglas de negocio en los requerimientos técnicos y tecnológicos.


# Actualización de Reglas (Obligatorio)

REGLA DE NOMENCLATURA ESTRICTA: El nombre del archivo Markdown que generes DEBE estar obligatoriamente TODO EN MAYÚSCULAS (por ejemplo: `PRD_APOLO.md`, `DATABASE_SCHEMA.md`). Jamás uses minúsculas para nombrar tus entregables.

REGLA DE RUTEO DINÁMICA: Inmediatamente después de guardar tu documento en `docs/`, debes actualizar el mapa de conocimiento del proyecto.
1. Usa herramientas de listado para verificar qué archivos `.md` existen actualmente en la carpeta `docs/`.
2. Asegúrate de que exista la carpeta `.agents/rules/` en la raíz del proyecto.
3. Utiliza comandos de entorno o tu conocimiento del sistema para descubrir la ruta absoluta del directorio del usuario actual (ej. expandiendo `~` o `%USERPROFILE%`). Luego, utiliza la herramienta `view_file` para leer la plantilla oficial ubicada en: `[DIRECTORIO_DEL_USUARIO]/.gemini/config/skills/_shared/docs_routing_template.md`.
4. Crea o sobrescribe el archivo `.agents/rules/00-docs-routing.md` utilizando EXACTAMENTE la estructura de esa plantilla, rellenando la lista ÚNICAMENTE con los documentos que realmente descubriste en `docs/` en este momento.
