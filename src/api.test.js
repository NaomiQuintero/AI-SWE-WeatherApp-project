/**
 * Test Cases for Weather API
 * Version simplificada para un proyecto pequeno.
 */

const {
  obtenerDatosClima,
  obtenerDatosClimaConCache,
  obtenerDatosClimaVariasCiudades,
  interpretarClima
} = require("./api");

global.fetch = jest.fn();

function crearStorageMock() {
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

describe("Weather API", () => {
  beforeEach(() => {
    fetch.mockReset();
  });

  test("interpretarClima should return a known description", () => {
    expect(interpretarClima(0)).toBe("Cielo despejado");
  });

  test("interpretarClima should return default text for unknown code", () => {
    expect(interpretarClima(999)).toBe("Clima variable");
  });

  test("obtenerDatosClima should return weather data for a valid city", async () => {
    fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          results: [{ latitude: 40.4168, longitude: -3.7038, name: "Madrid" }]
        })
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          current: { temperature_2m: 22, weather_code: 0 }
        })
      });

    const resultado = await obtenerDatosClima("Madrid");

    expect(resultado).toEqual({
      ciudad: "Madrid",
      temperatura: 22,
      descripcion: "Cielo despejado"
    });
  });

  test("obtenerDatosClima should return validation error for empty city", async () => {
    const resultado = await obtenerDatosClima("");

    expect(resultado.error).toContain("Debes proporcionar un nombre de ciudad valido");
    expect(fetch).not.toHaveBeenCalled();
  });

  test("obtenerDatosClima should return error when city does not exist", async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ results: [] })
    });

    const resultado = await obtenerDatosClima("CiudadInventada");

    expect(resultado.error).toContain("No se pudo encontrar la ciudad");
  });

  test("obtenerDatosClimaVariasCiudades should keep the input order", async () => {
    fetch.mockImplementation(async url => {
      if (url.includes("name=Madrid")) {
        return {
          ok: true,
          json: async () => ({
            results: [{ latitude: 40.4168, longitude: -3.7038, name: "Madrid" }]
          })
        };
      }

      if (url.includes("name=Paris")) {
        return {
          ok: true,
          json: async () => ({
            results: [{ latitude: 48.8566, longitude: 2.3522, name: "Paris" }]
          })
        };
      }

      if (url.includes("latitude=40.4168")) {
        return {
          ok: true,
          json: async () => ({
            current: { temperature_2m: 22, weather_code: 0 }
          })
        };
      }

      if (url.includes("latitude=48.8566")) {
        return {
          ok: true,
          json: async () => ({
            current: { temperature_2m: 15, weather_code: 61 }
          })
        };
      }

      throw new Error(`Unexpected URL: ${url}`);
    });

    const resultados = await obtenerDatosClimaVariasCiudades(["Madrid", "Paris"]);

    expect(resultados[0].ciudad).toBe("Madrid");
    expect(resultados[1].ciudad).toBe("Paris");
  });

  test("obtenerDatosClimaConCache should use cached data when still valid", async () => {
    const storage = crearStorageMock();

    jest.spyOn(Date, "now").mockReturnValue(1000);
    storage.setItem("clima:madrid", JSON.stringify({
      datos: {
        ciudad: "Madrid",
        temperatura: 22,
        descripcion: "Cielo despejado"
      },
      timestamp: 1000
    }));

    Date.now.mockReturnValue(1000 + (30 * 60 * 1000));

    const resultado = await obtenerDatosClimaConCache("Madrid", storage);

    expect(resultado.ciudad).toBe("Madrid");
    expect(fetch).not.toHaveBeenCalled();

    Date.now.mockRestore();
  });
});
