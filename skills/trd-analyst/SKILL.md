---
name: trd-analyst
description: Utiliza esta habilidad cuando el usuario solicite establecer el stack tecnologico, definir la arquitectura del proyecto, o requiera un Technical Requirement Document (TRD) basado en los requerimientos funcionales.
---
# Objetivo
Generar un Technical Requirement Document (TRD) estableciendo limites tecnicos estrictos a partir de un PRD.

# Instrucciones
1. Recibe y analiza el texto completo del PRD.
2. Identifica los requerimientos no funcionales ausentes (concurrencia, tiempos de respuesta, seguridad).
3. Formula preguntas directas al usuario para definir estos limites tecnicos, iterando hasta resolver ambiguedades.
4. Genera el TRD en formato Markdown, definiendo explicitamente: stack tecnologico, dependencias principales, convenciones de arquitectura y entorno de despliegue. Guárdalo OBLIGATORIAMENTE en la carpeta `docs/` del proyecto (créala si no existe).

# Convenciones Arquitectónicas Obligatorias
- **Arquitectura Hexagonal Pragmática:** El código se organiza en Módulos de Negocio (Vertical Slicing). La capa de Dominio usa interfaces ligeras y POJOs. Se prohíbe separar todo por capas tecnológicas monolíticas.
- **Providers (Singletons):** Infraestructura transversal (BD, Redis, APIs externas) va en `src/shared/infrastructure/providers/` operando como Singletons globales (incluso en Workers) para cuidar la memoria.
- **Offline Auth & WebSockets:** El modo offline debe sostenerse mediante hashes locales seguros (PIN local) sin forzar cierres de sesión por expiración. WebSockets usarán Redis adapter para escalabilidad.
- **Base de Datos (SQL):** Las PKs deben ser autoincrementales (`SERIAL`). Las FKs no deben llevar sufijo `_id`. Se exige uso de `paranoid` (soft-delete) y `underscored`.
- **API RESTful:** Rutas orientadas a recursos (sustantivos), con excepción de endpoints de Auth.
- **Paginación & Filtros:** Paginación plana en propiedad `meta` y filtros por query parameters estandarizados (`qc.*`, `order.*`).

# Restricciones
- No escribas codigo fuente de la aplicacion.
- Basa las decisiones tecnicas unicamente en las necesidades del PRD.
- Omite preambulos conversacionales.

# Flujo Recomendado
Tras la aprobación del TRD, recomienda al usuario invocar la habilidad **backend-architect** para modelar la estructura relacional de la Base de Datos.


# Actualización de Reglas (Obligatorio)

REGLA DE NOMENCLATURA ESTRICTA: El nombre del archivo Markdown que generes DEBE estar obligatoriamente TODO EN MAYÚSCULAS (por ejemplo: `PRD_APOLO.md`, `DATABASE_SCHEMA.md`). Jamás uses minúsculas para nombrar tus entregables.

REGLA DE RUTEO DINÁMICA: Inmediatamente después de guardar tu documento en `docs/`, debes actualizar el mapa de conocimiento del proyecto.
1. Usa herramientas de listado para verificar qué archivos `.md` existen actualmente en la carpeta `docs/`.
2. Asegúrate de que exista la carpeta `.agents/rules/` en la raíz del proyecto.
3. Utiliza comandos de entorno o tu conocimiento del sistema para descubrir la ruta absoluta del directorio del usuario actual (ej. expandiendo `~` o `%USERPROFILE%`). Luego, utiliza la herramienta `view_file` para leer la plantilla oficial ubicada en: `[DIRECTORIO_DEL_USUARIO]/.gemini/config/skills/_shared/docs_routing_template.md`.
4. Crea o sobrescribe el archivo `.agents/rules/00-docs-routing.md` utilizando EXACTAMENTE la estructura de esa plantilla, rellenando la lista ÚNICAMENTE con los documentos que realmente descubriste en `docs/` en este momento.
