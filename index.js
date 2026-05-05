let cuentaAtras = 0;

function isTargetDay() {
  const now = new Date();
  return now.getMonth() === 4 && now.getDate() === 17;
}

function getTargetDate() {
  const now = new Date();
  const year = now.getFullYear();
  let target = new Date(year, 4, 17);
  if (now >= target) {
    target = new Date(year + 1, 4, 17);
  }
  return target;
}

function celebrate() {
  const gradients = [
    "radial-gradient(circle, violet, orange, turquoise)",
    "radial-gradient(circle, turquoise, violet, orange)",
    "radial-gradient(circle, orange, turquoise, violet)",
    "radial-gradient(circle, crimson, orange, turquoise)",
    "radial-gradient(circle, cyan, crimson, orange)",
    "radial-gradient(circle, turquoise, cyan, crimson)",
    "radial-gradient(circle, orange, turquoise, cyan)",
  ];

  var current = 0;

  const gradientInterval = setInterval(() => {
    if (!isTargetDay()) {
      document.body.style.background = "";
      clearInterval(gradientInterval);
      return;
    }
    document.body.style.background = gradients[current];
    current++;
    current %= gradients.length;
  }, 1000);

  const confettiInterval = setInterval(() => {
    if (!isTargetDay()) {
      clearInterval(confettiInterval);
      return;
    }
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { x: Math.random(), y: Math.random() },
    });
  }, 2000);
}

const audioParty = document.querySelector("#audioParty");
const audioDontForget = document.querySelector("#audioDontForget");

if (isTargetDay()) {
  audioDontForget.pause();
} else {
  audioParty.pause();
}

const muteBtn = document.querySelector("#muteBtn");
const muteIcon = document.querySelector("#muteIcon");
muteBtn.addEventListener("click", () => {
  const muted = !audioParty.muted;
  audioParty.muted = muted;
  audioDontForget.muted = muted;
  if (!muted) {
    if (isTargetDay()) audioParty.play();
    else audioDontForget.play();
  }
  muteIcon.src = muted
    ? "static/volume-xmark-solid-full.svg"
    : "static/volume-solid-full.svg";
});

if (isTargetDay()) {
  cuentaAtras = 0;
  pintameElCrono();
  celebrate();
} else {
  cuentaAtras = Math.floor((getTargetDate() - new Date()) / 1000);
  pintameElCrono();
  setTimeout(cadaSegundo, 1000);
}

function cadaSegundo() {
  cuentaAtras--;
  pintameElCrono();

  if (cuentaAtras > 0) setTimeout(cadaSegundo, 1000);
  else celebrate();
}

function pintameElCrono() {
  const diatero = document.querySelector("#d");
  const horatero = document.querySelector("#h");
  const minutero = document.querySelector("#m");
  const segundero = document.querySelector("#s");

  let curr = cuentaAtras;
  let dias = Math.floor(curr / 86400);
  curr -= dias * 86400;
  let horas = Math.floor(curr / 3600);
  curr -= horas * 3600;
  let minutos = Math.floor(curr / 60);
  curr -= minutos * 60;
  let segundos = curr;
  if (dias < 10) dias = "0" + dias;
  if (horas < 10) horas = "0" + horas;
  if (minutos < 10) minutos = "0" + minutos;
  if (segundos < 10) segundos = "0" + segundos;
  diatero.textContent = dias;
  horatero.textContent = horas;
  minutero.textContent = minutos;
  segundero.textContent = segundos;
}
