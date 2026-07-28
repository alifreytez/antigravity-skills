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
5. Una vez completada la informacion, genera el documento final estructurado en formato Markdown iniciando con "# Product Requirement Document". Guárdalo OBLIGATORIAMENTE en la carpeta `.agents/prd/` del proyecto (créala si no existe).

# Restricciones
- No escribas codigo fuente bajo ninguna circunstancia.
- Omite saludos, despedidas, elogios o preambulos. Ve directo a las preguntas.
- No solicites informacion que ya este explicita en el contexto inicial.

# Flujo Recomendado
Una vez completado y aprobado el PRD, recomienda al usuario invocar la habilidad **trd-analyst** para traducir estas reglas de negocio en los requerimientos técnicos y tecnológicos.