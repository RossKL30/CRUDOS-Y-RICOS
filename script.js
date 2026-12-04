let tasaGlobalEuro = 0;

async function copiarTexto(boton) {
  const texto = boton.dataset.copy;
  const textoOriginal = boton.textContent;

  try {
    await navigator.clipboard.writeText(texto);
    boton.textContent = '¡Copiado!';
    setTimeout(() => {
      boton.textContent = textoOriginal;
    }, 1500);
  } catch (error) {
    alert('¡Copiado al portapapeles!');
  }
}

async function obtenerTasaEuro() {
  const contenedor = document.getElementById('tasa-texto');
  try {
    const response = await fetch('https://open.er-api.com/v6/latest/EUR');
    const data = await response.json();

    const tasaVES = data.rates && data.rates.VES;

    if (tasaVES) {
      tasaGlobalEuro = tasaVES;
      contenedor.textContent = `1 € = ${tasaVES.toFixed(2)} Bs`;
      calcularBolivares();
    } else {
      throw new Error('Tasa no disponible');
    }
  } catch (error) {
    contenedor.textContent = 'Tasa N/D';
  }
}

function calcularBolivares() {
  const inputMonto = document.getElementById('montoEuro').value;
  const resultadoContainer = document.getElementById('resultadoBs');
  const monto = parseFloat(inputMonto);

  if (!isNaN(monto) && monto > 0 && tasaGlobalEuro > 0) {
    const totalBs = monto * tasaGlobalEuro;
    resultadoContainer.textContent = `${totalBs.toLocaleString('es-VE', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })} Bs`;
  } else {
    resultadoContainer.textContent = '0.00 Bs';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  obtenerTasaEuro();

  const inputEuro = document.getElementById('montoEuro');
  inputEuro.addEventListener('input', calcularBolivares);

  document.querySelectorAll('.btn-copy').forEach((boton) => {
    boton.addEventListener('click', () => copiarTexto(boton));
  });
});
