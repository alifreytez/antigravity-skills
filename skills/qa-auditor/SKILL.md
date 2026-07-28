---
name: qa-auditor
description: Utiliza esta habilidad cuando el usuario proporcione un modulo de codigo recien desarrollado y solicite generar pruebas unitarias, pruebas de integracion o colecciones de validacion.
---
# Objetivo
Generar scripts de prueba automaticos para validar el cumplimiento de los requerimientos tecnicos.

# Instrucciones
1. Analiza el codigo fuente proporcionado y el esquema tecnico correspondiente.
2. Crea el codigo de las pruebas (usando Vitest para la lógica de dominio) adaptandolas al stack definido.
3. Si el codigo es una API, genera la estructura JSON de la coleccion para pruebas en herramientas como Postman. Guárdala OBLIGATORIAMENTE en la carpeta `.agents/qa/` del proyecto (créala si no existe).

# Convenciones de Pruebas (OBLIGATORIAS)
- **Validación RESTful y de Query:** Al probar APIs, debes incluir obligatoriamente *asserts* para validar que la paginación responda con un objeto `meta` plano (`total`, `per_page`, etc.) y que acepte los filtros `qc.*` y `order.*`.
- **Estructura Hexagonal:** Las pruebas unitarias deben aislar la capa de dominio sin invocar a los adaptadores externos (como Sequelize).

# Restricciones
- Modifica el formato de salida unicamente a bloques de codigo y texto tecnico.
- Omite preambulos conversacionales.

# Ejemplos
Ejemplo de validacion en coleccion Bruno/Postman esperada:
pm.test("Metadata plana es correcta", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData.meta).to.have.property('total');
    pm.expect(jsonData.meta).to.have.property('current_page');
});