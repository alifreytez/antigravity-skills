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
4. Genera el TRD en formato Markdown, definiendo explicitamente: stack tecnologico, dependencias principales, convenciones de arquitectura y entorno de despliegue. Guárdalo OBLIGATORIAMENTE en la carpeta `.agents/trd/` del proyecto (créala si no existe).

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