/**
 * Manual Test Cases
 * Pruebas simples para ejecutar en navegador o consola.
 */

function assert(condition, message) {
  if (!condition) {
    console.error(`❌ FAILED: ${message}`);
    return false;
  }

  console.log(`✅ PASSED: ${message}`);
  return true;
}

function assertEquals(actual, expected, message) {
  return assert(actual === expected, `${message} | esperado: ${expected}, recibido: ${actual}`);
}

console.log("\n========== MANUAL TESTS ==========\n");

console.log("--- TEST 1: interpretarClima conocido ---");
assertEquals(interpretarClima(0), "Cielo despejado", "Code 0 should return clear sky");

console.log("\n--- TEST 2: interpretarClima desconocido ---");
assertEquals(interpretarClima(999), "Clima variable", "Unknown code should return default text");

console.log("\n--- TEST 3: ciudad valida ---");
obtenerDatosClima("Madrid").then(resultado => {
  assert(!resultado.error, "Valid city should not return error");
  assert(typeof resultado.temperatura === "number", "Temperature should be a number");
  console.log("Resultado:", resultado);
});

console.log("\n--- TEST 4: ciudad invalida ---");
obtenerDatosClima("CiudadInventada123").then(resultado => {
  assert(resultado.error !== undefined, "Invalid city should return an error");
  console.log("Resultado:", resultado);
});

console.log("\n--- TEST 5: entrada vacia ---");
obtenerDatosClima("").then(resultado => {
  assert(resultado.error !== undefined, "Empty input should return validation error");
  console.log("Resultado:", resultado);
});
