const CODIGOS_CLIMA = {
  0: "Cielo despejado",
  1: "Principalmente despejado",
  2: "Parcialmente nublado",
  3: "Nublado",
  45: "Niebla",
  48: "Escarcha",
  51: "Llovizna ligera",
  61: "Lluvia débil",
  71: "Nieve leve",
  95: "Tormenta eléctrica"
};

const DURACION_CACHE_CLIMA_MS = 60 * 60 * 1000;
const cacheEnMemoria = crearAlmacenamientoEnMemoria();

/**
 * Obtiene el clima actual de una ciudad usando la API de Open-Meteo.
 *
 * El flujo de la funcion es:
 * 1. Buscar la ciudad en la API de geocodificacion.
 * 2. Obtener su latitud y longitud.
 * 3. Consultar el clima actual con esas coordenadas.
 * 4. Devolver un objeto simple con ciudad, temperatura y descripcion.
 *
 * @param {string} ciudad Nombre de la ciudad que se desea consultar.
 * Puede incluir espacios o caracteres especiales.
 *
 * @returns {Promise<{ciudad: string, temperatura: number, descripcion: string} | {error: string}>}
 * Devuelve una promesa que resuelve en:
 * - Un objeto con `ciudad`, `temperatura` y `descripcion` cuando la consulta es exitosa.
 * - Un objeto con `error` cuando la entrada es invalida, la ciudad no existe,
 *   ocurre una falla de red o alguna API responde con error.
 *
 * @example
 * obtenerDatosClima("Madrid").then(resultado => {
 *   if (resultado.error) {
 *     console.error(resultado.error);
 *     return;
 *   }
 *
 *   console.log(resultado);
 *   // {
 *   //   ciudad: "Madrid",
 *   //   temperatura: 22,
 *   //   descripcion: "Cielo despejado"
 *   // }
 * });
 */
async function obtenerDatosClima(ciudad) {
  try {
    if (typeof ciudad !== "string" || !ciudad.trim()) {
      throw new Error("Debes proporcionar un nombre de ciudad valido");
    }

    const ciudadLimpia = ciudad.trim();

    // 1. Obtener coordenadas (Latitud y Longitud)
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ciudadLimpia)}&count=1&format=json`;

    const respuestaGeo = await fetch(geoUrl);

    // Error de red o servidor
    if (!respuestaGeo.ok) throw new Error("Error al conectar con el servicio de geolocalización");

    const datosGeo = await respuestaGeo.json();

    // Error: Ciudad no encontrada
    if (!datosGeo.results || datosGeo.results.length === 0) {
      throw new Error(`No se pudo encontrar la ciudad: "${ciudad}"`);
    }

    const { latitude, longitude, name } = datosGeo.results[0];

    // 2. Obtener solo los datos actuales que realmente usamos
    const climaUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code`;
    
    const respuestaClima = await fetch(climaUrl);

    if (!respuestaClima.ok) throw new Error("Error al obtener los datos del clima");

    const datosClima = await respuestaClima.json();
    const infoActual = datosClima.current;

    if (!infoActual || typeof infoActual.temperature_2m !== "number" || typeof infoActual.weather_code !== "number") {
      throw new Error("La API no devolvio datos del clima actual validos");
    }

    // 3. Devolver el objeto formateado
    return {
      ciudad: name,
      temperatura: infoActual.temperature_2m,
      descripcion: interpretarClima(infoActual.weather_code)
    };

  } catch (error) {
    // Manejo de errores de red o lógica
    console.error("Hubo un problema:", error.message);
    return { error: error.message };
  }
}

/**
 * Obtiene el clima actual de varias ciudades en paralelo.
 *
 * @param {string[]} ciudades Lista de ciudades a consultar.
 * @returns {Promise<Array<{ciudad: string, temperatura: number, descripcion: string} | {error: string}>>}
 * Devuelve un arreglo con un resultado por cada ciudad, manteniendo el mismo orden
 * de entrada. Si una ciudad falla, su posicion contiene un objeto con `error`.
 *
 * @example
 * obtenerDatosClimaVariasCiudades(["Madrid", "Paris", "Bogota"]).then(console.log);
 */
async function obtenerDatosClimaVariasCiudades(ciudades) {
  if (!Array.isArray(ciudades) || ciudades.length === 0) {
    return [{ error: "Debes proporcionar un arreglo de ciudades" }];
  }

  return Promise.all(ciudades.map(ciudad => obtenerDatosClima(ciudad)));
}

/**
 * Obtiene el clima de una ciudad usando cache con expiracion por tiempo.
 *
 * @param {string} ciudad Nombre de la ciudad.
 * @param {{getItem: Function, setItem: Function, removeItem: Function}} [storage]
 * Almacenamiento opcional compatible con `localStorage`. Si no existe, se usa
 * una cache en memoria para que funcione tambien en otros entornos.
 *
 * @returns {Promise<{ciudad: string, temperatura: number, descripcion: string} | {error: string}>}
 * Devuelve datos desde cache si fueron guardados hace menos de una hora; de lo
 * contrario, consulta la API y guarda el resultado exitoso.
 */
async function obtenerDatosClimaConCache(ciudad, storage = obtenerAlmacenamientoCache()) {
  const clave = construirClaveCacheClima(ciudad);
  const datosEnCache = leerClimaDesdeCache(clave, storage);

  if (datosEnCache) {
    return datosEnCache;
  }

  const resultado = await obtenerDatosClima(ciudad);

  if (!resultado.error) {
    guardarClimaEnCache(clave, resultado, storage);
  }

  return resultado;
}

// Funcion auxiliar para convertir el codigo numerico de Open-Meteo en texto
function interpretarClima(codigo) {
  return CODIGOS_CLIMA[codigo] || "Clima variable";
}

function guardarClimaEnCache(clave, datosClima, storage = obtenerAlmacenamientoCache()) {
  const payload = {
    datos: datosClima,
    timestamp: Date.now()
  };

  storage.setItem(clave, JSON.stringify(payload));
}

function leerClimaDesdeCache(clave, storage = obtenerAlmacenamientoCache()) {
  const valorGuardado = storage.getItem(clave);

  if (!valorGuardado) {
    return null;
  }

  try {
    const payload = JSON.parse(valorGuardado);

    if (!payload || typeof payload.timestamp !== "number") {
      storage.removeItem(clave);
      return null;
    }

    const sigueVigente = Date.now() - payload.timestamp < DURACION_CACHE_CLIMA_MS;

    if (!sigueVigente) {
      storage.removeItem(clave);
      return null;
    }

    return payload.datos;
  } catch (error) {
    storage.removeItem(clave);
    return null;
  }
}

function construirClaveCacheClima(ciudad) {
  return `clima:${String(ciudad).trim().toLowerCase()}`;
}

function obtenerAlmacenamientoCache() {
  if (typeof localStorage !== "undefined") {
    return localStorage;
  }

  return cacheEnMemoria;
}

function crearAlmacenamientoEnMemoria() {
  const datos = {};

  return {
    getItem(clave) {
      return Object.prototype.hasOwnProperty.call(datos, clave) ? datos[clave] : null;
    },
    setItem(clave, valor) {
      datos[clave] = String(valor);
    },
    removeItem(clave) {
      delete datos[clave];
    }
  };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    obtenerDatosClimaConCache,
    obtenerDatosClima,
    obtenerDatosClimaVariasCiudades,
    interpretarClima
  };
}
