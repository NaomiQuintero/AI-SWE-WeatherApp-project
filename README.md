# 🌦️ Project Weather

Proyecto en **JavaScript** para consultar el clima actual de una ciudad usando la API de **Open-Meteo**. Fue desarrollado como parte de un curso de **AI** y sirve como práctica de consumo de APIs, manejo de errores, asincronía, testing y una UI básica.

## 🎯 Objetivo

La lógica principal recibe el nombre de una ciudad, obtiene sus coordenadas con la Geocoding API y después consulta el clima actual. El resultado se devuelve en un objeto JSON simple y fácil de entender.

## ✨ Funcionalidades principales

- 🔍 Buscar una ciudad por nombre.
- 📍 Obtener latitud y longitud automáticamente.
- 🌡️ Consultar temperatura actual.
- 📖 Traducir códigos climáticos a descripciones legibles.
- 🛡️ Manejar errores de ciudad inválida, fallos de API o red.
- 🔄 Consultar varias ciudades en paralelo.
- ⚡ Guardar resultados en caché local durante 1 hora.

## 🚀 Cómo usar el proyecto

### 1. Interfaz web

Abre `index.html` en tu navegador, escribe una ciudad y consulta el resultado desde la interfaz.

### 2. Consola del navegador

Puedes ejecutar funciones directamente:

```js
obtenerDatosClima("Madrid").then(console.log);
obtenerDatosClimaVariasCiudades(["Madrid", "Bogota", "Tokyo"]).then(console.log);
```

### 3. Node.js

Usa **Node 18 o superior** para contar con `fetch` nativo.

```bash
node
```

Luego carga tu lógica y ejecuta consultas manuales.

## 🧪 Ejecución de pruebas

### Pruebas manuales

Usa `src/api.manual-tests.js` para validar casos básicos rápidamente desde consola.

### Pruebas automatizadas con Jest

1. Instala Jest:

```bash
npm install --save-dev jest
```

2. Configura tu `package.json`:

```json
{
  "scripts": {
    "test": "jest"
  }
}
```

3. Ejecuta:

```bash
npm test
```

✅ Ejecuta: `npm test`

## 📊 Ejemplo de salida

Cuando realizas una consulta exitosa, recibiras un objeto como este:

```json
{
  "ciudad": "Madrid",
  "temperatura": 22,
  "descripcion": "Cielo despejado"
}
```

## 🏗️ Estructura del repositorio

| Archivo | Descripción |
|---|---|
| `src/api.js` | 🧠 Lógica principal y consumo de APIs. |
| `src/api.test.js` | 🧪 Pruebas unitarias automatizadas con Jest. |
| `src/api.manual-tests.js` | 🛠️ Scripts de prueba rápida para consola. |
| `index.html` / `assets/css/style.css` / `src/app.js` | 🎨 Interfaz de usuario básica y estilos. |
| `TEST_CASES.md` | 📝 Documentación de escenarios de prueba. |

## 🛠️ Tecnologías usadas

| Tecnología | Uso en el proyecto |
|---|---|
| `JavaScript (ES6+)` | Lenguaje base. |
| `Fetch API` | Para peticiones HTTP asíncronas. |
| `Open-Meteo API` | Proveedor de datos geográficos y climáticos. |
| `Jest` | Framework de testing. |
| `HTML5 / CSS3` | Interfaz de usuario básica. |

## 🔒 Privacidad y rendimiento

- **Optimización:** implementamos un sistema de caché local de 1 hora para evitar llamadas innecesarias a la API y mejorar la velocidad.
- **Transparencia:** los datos de ubicación se envían exclusivamente a Open-Meteo para procesar la solicitud climática.
- **Privacidad:** el proyecto no solicita datos sensibles ni autenticación del usuario.

## 📚 Buenas prácticas aplicadas

- Uso de `encodeURIComponent()` para entradas seguras.
- Validación de respuestas HTTP con `response.ok`.
- Manejo de errores con `try/catch`.
- Separación entre lógica, pruebas y UI.
- Cobertura de casos básicos felices y de error.

## 🌟 Estado del proyecto

Este proyecto funciona como una base práctica de IA y para aprender integración con APIs, asincronía y testing en JavaScript.

🌟 Este proyecto es una base excelente para escalar a una app de clima profesional.
