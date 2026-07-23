const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const result = document.getElementById("result");
const resultText = document.getElementById("resultText");
const againBtn = document.getElementById("againBtn");
const whatsLink = document.getElementById("whatsLink");
const buttonsArea = document.getElementById("buttonsArea");

// ✅ Personaliza esto:
const YOUR_NAME = "Jason";
const THEIR_NAME = "Sofi"; // puedes poner su nombre
const WHATS_NUMBER_INTERNATIONAL = "56972731553"; // ej: 56912345678 (Chile)

// Mensaje para WhatsApp
const message = encodeURIComponent(
  `Holaa \n\nOk, ganó el universo: ¿salimos? \n` +
  `.Propongo algo piola: un cafecito / helado / paseo corto (solo son ideas)\n\n` +
  `— ${YOUR_NAME}`
);

whatsLink.href = `https://wa.me/${WHATS_NUMBER_INTERNATIONAL}?text=${message}`;

let noMoves = 0;

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function moveNoButton(pointerX, pointerY) {
  const area = buttonsArea.getBoundingClientRect();
  const btn = noBtn.getBoundingClientRect();

  // límites dentro del área (con un margen)
  const margin = 10;
  const minX = margin;
  const minY = margin;
  const maxX = area.width - btn.width - margin;
  const maxY = area.height - btn.height - margin;

  let targetX, targetY;

  if (pointerX != null && pointerY != null) {
    const relX = pointerX - area.left;
    const relY = pointerY - area.top;

    const centerX = (btn.left - area.left) + btn.width / 2;
    const centerY = (btn.top - area.top) + btn.height / 2;

    const dx = centerX - relX;
    const dy = centerY - relY;

    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;

    const jump = 90 + Math.random() * 70;
    targetX = (centerX - btn.width / 2) + ux * jump + (Math.random() * 40 - 20);
    targetY = (centerY - btn.height / 2) + uy * jump + (Math.random() * 40 - 20);
  } else {
    targetX = Math.random() * (maxX - minX) + minX;
    targetY = Math.random() * (maxY - minY) + minY;
  }

  targetX = clamp(targetX, minX, maxX);
  targetY = clamp(targetY, minY, maxY);

  noBtn.style.position = "absolute";
  noBtn.style.left = `${targetX}px`;
  noBtn.style.top = `${targetY}px`;

  noMoves++;
  if (noMoves === 3) noBtn.textContent = "No (??) 🙃";
  if (noMoves === 6) noBtn.textContent = "No (imposible) 😵";
  if (noMoves >= 9) noBtn.textContent = "Ok ya 😭";
}

function showResult() {
  buttonsArea.classList.add("hidden");
  result.classList.remove("hidden");
  resultText.textContent =
    `Listo 😌 Entonces ${THEIR_NAME} y yo salimos. ` +
    `La idea es que la pases bien y despejar tu mente, sabes que estoy dispo para ti.`;
}

function resetAll() {
  result.classList.add("hidden");
  buttonsArea.classList.remove("hidden");
  noBtn.style.position = "";
  noBtn.style.left = "";
  noBtn.style.top = "";
  noBtn.textContent = "No 🙃";
  noMoves = 0;
}

/* ✅ Escape más fluido (evita jitter en Android) */
let noCooldown = false;
function tryMove(e) {
  if (noCooldown) return;
  noCooldown = true;
  setTimeout(() => (noCooldown = false), 180);

  const x = e?.clientX ?? (e?.touches?.[0]?.clientX);
  const y = e?.clientY ?? (e?.touches?.[0]?.clientY);
  moveNoButton(x, y);
}

// PC
noBtn.addEventListener("mouseenter", tryMove);

// Móvil
noBtn.addEventListener("touchstart", (e) => {
  tryMove(e);
  e.preventDefault();
}, { passive: false });

noBtn.addEventListener("pointerdown", (e) => {
  tryMove(e);
  e.preventDefault();
});

// “Sí” gana siempre
yesBtn.addEventListener("click", showResult);
againBtn.addEventListener("click", resetAll);
