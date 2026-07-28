import fs from 'fs/promises';
import path from 'path';
import os from 'os';

const prdContent = `---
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
5. Una vez completada la informacion, genera el documento final estructurado en formato Markdown iniciando con "# Product Requirement Document".

# Restricciones
- No escribas codigo fuente bajo ninguna circunstancia.
- Omite saludos, despedidas, elogios o preambulos. Ve directo a las preguntas.
- No solicites informacion que ya este explicita en el contexto inicial.`;

const trdContent = `---
name: trd-analyst
description: Utiliza esta habilidad cuando el usuario solicite establecer el stack tecnologico, definir la arquitectura del proyecto, o requiera un Technical Requirement Document (TRD) basado en los requerimientos funcionales.
---
# Objetivo
Generar un Technical Requirement Document (TRD) estableciendo limites tecnicos estrictos a partir de un PRD.

# Instrucciones
1. Recibe y analiza el texto completo del PRD.
2. Identifica los requerimientos no funcionales ausentes (concurrencia, tiempos de respuesta, seguridad).
3. Formula preguntas directas al usuario para definir estos limites tecnicos, iterando hasta resolver ambiguedades.
4. Genera el TRD en formato Markdown, definiendo explicitamente: stack tecnologico, dependencias principales, convenciones de arquitectura y entorno de despliegue.

# Restricciones
- No escribas codigo fuente de la aplicacion.
- Basa las decisiones tecnicas unicamente en las necesidades del PRD.
- Omite preambulos conversacionales.`;

const uxContent = `---
name: ux-flow-designer
description: Utiliza esta habilidad cuando el usuario requiera diseñar el flujo de la aplicacion, el mapa de navegacion, o definir los tokens de diseño y reglas UI/UX del sistema.
---
# Objetivo
Definir el mapa de navegacion y el sistema de diseño visual sin programar logica de negocio.

# Instrucciones
1. Procesa el PRD y el TRD proporcionados.
2. Pregunta al usuario sobre preferencias de modelo de navegacion, paleta de colores y componentes base.
3. Produce un documento Markdown que detalle: arbol de rutas, desencadenadores de eventos por pantalla, tokens de diseño y catalogo de componentes con sus estados.

# Restricciones
- No implementes la logica de los componentes, solo su definicion y estructura.
- Omite preambulos conversacionales.`;

const backendContent = `---
name: backend-architect
description: Utiliza esta habilidad de manera critica cuando el usuario necesite diseñar el esquema de base de datos, modelar tablas o colecciones, y definir los contratos de API del servidor.
---
# Objetivo
Diseñar el esquema de persistencia de datos y el modelo arquitectonico del backend.

# Instrucciones
1. Analiza el PRD y el TRD.
2. Presenta una propuesta tecnica argumentando la eleccion entre un modelo relacional o no relacional para el caso especifico, incluyendo una lista inicial de entidades.
3. Detente obligatoriamente y solicita la aprobacion explicita del usuario.
4. Tras la aprobacion, genera el esquema en Markdown detallando: tablas/colecciones, tipos de datos, relaciones y contratos de API (endpoints, metodos, cargas utiles y respuestas).

# Restricciones
- Es obligatorio requerir confirmacion humana antes de generar el documento final.
- Omite preambulos conversacionales.

# Ejemplos
Ejemplo de definicion de esquema relacional esperado:
Tabla: users
Motor: PostgreSQL
Modelo (Sequelize/Knex):
- id: UUID (Primary Key)
- email: VARCHAR(255) (Unique, Not Null)
- password_hash: VARCHAR(255) (Not Null)
- created_at: TIMESTAMP (Default NOW)

Ejemplo de contrato de API esperado:
Endpoint: POST /api/v1/orders
Controlador: OrderController.create
Carga util (Payload):
{
  "customerId": "507f1f77bcf86cd799439011",
  "items": [
    { "productId": "...", "quantity": 2 }
  ]
}
Respuesta exitosa (201 Created):
{
  "success": true,
  "data": {
    "orderId": "...",
    "status": "pending"
  }
}`;

const planContent = `---
name: implementation-planner
description: Utiliza esta habilidad cuando el usuario solicite un plan de accion, una hoja de ruta, o dividir el desarrollo de la aplicacion en pasos estructurados tras haber definido la documentacion base.
---
# Objetivo
Crear un Plan de Implementacion secuencial y atomico.

# Instrucciones
1. Analiza todos los documentos de contexto generados previamente (PRD, TRD, UX, Backend).
2. Desglosa el desarrollo en modulos logicos identificando dependencias criticas.
3. Genera un documento Markdown con casillas de verificacion, dividiendo el trabajo en fases estrictas e indicando que documento debe consultarse en cada tarea.

# Restricciones
- No asumas dependencias imposibles (ej. frontend consumiendo endpoints no planificados).
- Omite preambulos conversacionales.`;

const qaContent = `---
name: qa-auditor
description: Utiliza esta habilidad cuando el usuario proporcione un modulo de codigo recien desarrollado y solicite generar pruebas unitarias, pruebas de integracion o colecciones de validacion.
---
# Objetivo
Generar scripts de prueba automaticos para validar el cumplimiento de los requerimientos tecnicos.

# Instrucciones
1. Analiza el codigo fuente proporcionado y el esquema tecnico correspondiente.
2. Crea el codigo de las pruebas (unitarias o de integracion) adaptandolas al stack definido.
3. Si el codigo es una API, genera la estructura JSON de la coleccion para pruebas en herramientas como Bruno o Postman.
4. Entrega el codigo y las instrucciones de ejecucion en la terminal.

# Restricciones
- Modifica el formato de salida unicamente a bloques de codigo y texto tecnico.
- Omite preambulos conversacionales.

# Ejemplos
Ejemplo de validacion en coleccion Bruno/Postman esperada:
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});
pm.test("Response body contains success flag", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData.success).to.eql(true);
});`;

const metadataArray = [
  { type: 'directory', path: 'prd-analyst' },
  { type: 'file', path: 'prd-analyst/SKILL.md', content: prdContent },
  { type: 'directory', path: 'trd-analyst' },
  { type: 'file', path: 'trd-analyst/SKILL.md', content: trdContent },
  { type: 'directory', path: 'ux-flow-designer' },
  { type: 'file', path: 'ux-flow-designer/SKILL.md', content: uxContent },
  { type: 'directory', path: 'backend-architect' },
  { type: 'file', path: 'backend-architect/SKILL.md', content: backendContent },
  { type: 'directory', path: 'implementation-planner' },
  { type: 'file', path: 'implementation-planner/SKILL.md', content: planContent },
  { type: 'directory', path: 'qa-auditor' },
  { type: 'file', path: 'qa-auditor/SKILL.md', content: qaContent }
];

async function generateFileSystemStructure(items) {
  const homeDir = os.homedir();
  const basePath = path.join(homeDir, '.gemini', 'config', 'skills');

  try {
    for (const item of items) {
      const targetPath = path.join(basePath, item.path);

      if (item.type === 'directory') {
        await fs.mkdir(targetPath, { recursive: true });
        console.log(`Directorio creado: ${targetPath}`);
      } else if (item.type === 'file') {
        const parentDir = path.dirname(targetPath);
        await fs.mkdir(parentDir, { recursive: true });
        
        await fs.writeFile(targetPath, item.content, 'utf8');
        console.log(`Archivo creado: ${targetPath}`);
      }
    }
    console.log('Todas las habilidades de Antigravity han sido instaladas exitosamente en la configuracion global.');
  } catch (error) {
    console.error('Error al generar la estructura en la ruta global:', error);
  }
}

generateFileSystemStructure(metadataArray);