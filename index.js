function $(selector) {
  return document.querySelector(selector);
}
const inputDias = $("#dias");
const inputHoras = $("#horas");
const inputMinutos = $("#minutos");
const inputSegundos = $("#segundos");

const buttonStart = $("#empezar");

buttonStart.addEventListener("click", handleClick);

let cuentaAtras = 0;

function handleClick(event) {
  const dias = inputDias.value;
  const horas = inputHoras.value;
  const minutos = inputMinutos.value;
  const segundos = inputSegundos.value;

  cuentaAtras = parseInt(dias) * 24 * 60 * 60 + parseInt(horas) * 60 * 60 + parseInt(minutos) * 60 + parseInt(segundos);

  pintameElCrono();

  //   const minutero = $("#temporizador>#m");
  //   const segundero = $("#temporizador>#s");

  //   minutero.textContent = minutos;
  //   segundero.textContent = segundos;

  setTimeout(cadaSegundo, 1000);
  setTimeout(finalizarCuentaAtras, cuentaAtras * 1000);
}

function cadaSegundo() {
  cuentaAtras--;
  console.log(cuentaAtras);
  pintameElCrono();

  if (cuentaAtras > 0) setTimeout(cadaSegundo, 1000);
}

function finalizarCuentaAtras() {
  const body = $("body");
  body.classList.add("red");
}

function pintameElCrono() {
  const diatero = $("#temporizador>#d");
  const horatero = $("#temporizador>#h");
  const minutero = $("#temporizador>#m");
  const segundero = $("#temporizador>#s");

  let curr = cuentaAtras;
  let dias = Math.floor(curr / 86400);
  curr -= dias * 86400;
  let horas = Math.floor(curr / 3600);
  curr -= horas * 3600;
  let minutos = Math.floor(curr / 60);
  curr -= minutos * 60;
  let segundos = curr;
  if (dias < 10) {
    dias = "0" + dias;
  }
  if (horas < 10) {
    horas = "0" + horas;
  }
  if (minutos < 10) {
    minutos = "0" + minutos;
  }
  if (segundos < 10) {
    segundos = "0" + segundos;
  }
  diatero.textContent = dias;
  horatero.textContent = horas;
  minutero.textContent = minutos;
  segundero.textContent = segundos;
}
