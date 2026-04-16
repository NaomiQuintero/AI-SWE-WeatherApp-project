const weatherForm = document.getElementById("weather-form");
const cityInput = document.getElementById("city-input");
const statusElement = document.getElementById("status");
const resultElement = document.getElementById("result");
const resultCity = document.getElementById("result-city");
const resultTemp = document.getElementById("result-temp");
const resultDescription = document.getElementById("result-description");
const submitButton = weatherForm ? weatherForm.querySelector("button") : null;

if (weatherForm) {
  weatherForm.addEventListener("submit", async event => {
    event.preventDefault();

    const ciudad = cityInput.value.trim();

    setLoadingState(true);
    mostrarEstado("Consultando clima...", "loading");
    ocultarResultado();

    const resultado = await obtenerDatosClimaConCache(ciudad);

    setLoadingState(false);

    if (resultado.error) {
      mostrarEstado(resultado.error, "error");
      return;
    }

    mostrarEstado("Consulta completada correctamente.");
    mostrarResultado(resultado);
  });
}

function mostrarResultado(datosClima) {
  resultCity.textContent = datosClima.ciudad;
  resultTemp.textContent = datosClima.temperatura;
  resultDescription.textContent = datosClima.descripcion;
  resultElement.classList.remove("hidden");
}

function ocultarResultado() {
  resultElement.classList.add("hidden");
}

function mostrarEstado(mensaje, tipo = "") {
  statusElement.textContent = mensaje;
  statusElement.className = "status";

  if (tipo) {
    statusElement.classList.add(tipo);
  }
}

function setLoadingState(estaCargando) {
  cityInput.disabled = estaCargando;
  submitButton.disabled = estaCargando;
  submitButton.textContent = estaCargando ? "Buscando..." : "Buscar";
}
