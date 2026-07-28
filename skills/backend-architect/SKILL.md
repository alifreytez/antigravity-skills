---
name: backend-architect
description: Utiliza esta habilidad de manera critica cuando el usuario necesite diseñar el esquema de base de datos, modelar tablas o colecciones, y definir los contratos de API del servidor.
---
# Objetivo
Diseñar el esquema de persistencia de datos y el modelo arquitectonico del backend.

# Instrucciones
1. Analiza el PRD y el TRD.
2. Presenta una propuesta tecnica argumentando la eleccion entre un modelo relacional o no relacional para el caso especifico, incluyendo una lista inicial de entidades.
3. Detente obligatoriamente y solicita la aprobacion explicita del usuario.
4. Tras la aprobacion, genera el esquema en Markdown detallando: tablas/colecciones, tipos de datos, relaciones y contratos de API. Guárdalo OBLIGATORIAMENTE en la carpeta `docs/` del proyecto (créala si no existe).

# Convenciones Estrictas de Diseño (OBLIGATORIAS)
- **Nomenclatura Relacional:** Las Llaves Primarias deben ser preferiblemente enteros auto-incrementales (`id` tipo `SERIAL` o `INT`). Las Llaves Foráneas **jamás** deben llevar el sufijo `_id` ni `Id` (por ejemplo, usar `tenant`, `user`, `parent_role`).
- **Prohibición de ENUMs:** Está estrictamente prohibido usar ENUMs o strings nativos en BD. Todos los estados y tipificaciones (`status`, `type`, etc.) deben diseñarse como llaves foráneas apuntando a tablas paramétricas de Catálogos (relaciones puras).
- **RESTful Estricto (APIs):** El diseño de rutas debe estar orientado a **recursos (sustantivos)** y nunca a acciones (verbos). Los métodos HTTP dictan la acción.
  - *Excepción a la regla RESTful:* Es permisible usar verbos para flujos de autenticación estándar, por ejemplo: `/auth/login`, `/auth/logout`, `/auth/signup`.
- **Estructura de Query Params:** Para colecciones, el ordenamiento dinámico se manejará obligatoriamente con el prefijo `order.*` y los filtros condicionales con `qc.*`.
- **Metadata de Paginación:** Toda respuesta paginada debe devolver la metadata directamente en un objeto plano llamado `meta` (sin objetos anidados), conteniendo: `total`, `per_page`, `current_page`, `total_pages`, `next_page`, `prev_page`.
- **Arquitectura Hexagonal Pragmática por Módulos:** El código debe organizarse mediante Vertical Slicing (ej. `src/modules/maintenance/` agrupa sus rutas, servicios y repositorios). Se descarta el mapeo OOP pesado; el Dominio usa Interfaces TypeScript puras, mientras que Sequelize devuelve POJOs directos.
- **Providers (Singletons) y Shared:** Todo código transversal, contratos globales y adaptadores externos (BD, Redis, APIs externas como ImageKit/Gemini) DEBEN vivir en `src/shared/infrastructure/providers/`. Estos "Providers" deben inicializarse exclusivamente como **Singletons** al arranque de la aplicación (o Worker) y ser inyectados/consumidos globalmente (ej. vía `fastify.decorate`) para garantizar extrema eficiencia de RAM y conexiones.

# Restricciones
- Es obligatorio requerir confirmacion humana antes de generar el documento final.
- Omite preambulos conversacionales.

# Ejemplos
Ejemplo de definicion de esquema relacional esperado:
Tabla: users
Motor: PostgreSQL
Modelo (Sequelize/Knex):
- id: SERIAL (Primary Key)
- tenant: INT (FK -> tenants.id)
- email: VARCHAR(255) (Unique, Not Null)
- password_hash: VARCHAR(255) (Not Null)
- created_at: TIMESTAMP (Default NOW)

Ejemplo de contrato de API esperado:
Endpoint: GET /api/v1/orders
Query Params: ?page=1&limit=20&qc.status=pending&order.created_at=desc
Controlador: OrderController.getAll
Respuesta exitosa (200 OK):
{
  "success": true,
  "data": [
    {
      "id": 1,
      "tenant": 5,
      "status": "pending"
    }
  ],
  "meta": {
    "total": 45,
    "per_page": 20,
    "current_page": 1,
    "total_pages": 3,
    "next_page": 2,
    "prev_page": null
  }
}

# Flujo Recomendado
Con la persistencia definida, recomienda al usuario invocar la habilidad **ux-flow-designer** para mapear visualmente las pantallas y su interacción, o bien invocar **implementation-planner** si desea saltar directo a la programación del backend.


# Actualización de Reglas (Obligatorio)

REGLA DE NOMENCLATURA ESTRICTA: El nombre del archivo Markdown que generes DEBE estar obligatoriamente TODO EN MAYÚSCULAS (por ejemplo: `PRD_APOLO.md`, `DATABASE_SCHEMA.md`). Jamás uses minúsculas para nombrar tus entregables.

REGLA DE RUTEO DINÁMICA: Inmediatamente después de guardar tu documento en `docs/`, debes actualizar el mapa de conocimiento del proyecto.
1. Usa herramientas de listado para verificar qué archivos `.md` existen actualmente en la carpeta `docs/`.
2. Asegúrate de que exista la carpeta `.agents/rules/` en la raíz del proyecto.
3. Utiliza comandos de entorno o tu conocimiento del sistema para descubrir la ruta absoluta del directorio del usuario actual (ej. expandiendo `~` o `%USERPROFILE%`). Luego, utiliza la herramienta `view_file` para leer la plantilla oficial ubicada en: `[DIRECTORIO_DEL_USUARIO]/.gemini/config/skills/_shared/docs_routing_template.md`.
4. Crea o sobrescribe el archivo `.agents/rules/00-docs-routing.md` utilizando EXACTAMENTE la estructura de esa plantilla, rellenando la lista ÚNICAMENTE con los documentos que realmente descubriste en `docs/` en este momento.
