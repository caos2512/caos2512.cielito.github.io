function typeWriter(element, text, speed = 40, callback) {
  element.innerHTML = "";
  let i = 0;

  function typing() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, speed);
    } else if (callback) {
      callback();
    }
  }
  typing();
}

const introElement = document.querySelector("#intro .typewriter");

const frasesIntro = [
  "Hay historias que cambian tu vida...",
  "Y la nuestra es una de ellas 💖",
  "Desde el 28/12/25 mi mundo es más bonito...",
];

let fraseIndex = 0;

function mostrarIntro() {
  if (fraseIndex < frasesIntro.length) {
    typeWriter(introElement, frasesIntro[fraseIndex], 50, () => {
      setTimeout(() => {
        fraseIndex++;
        mostrarIntro();
      }, 1200);
    });
  } else {
    setTimeout(() => {
      document.getElementById("intro").style.opacity = "0";
      document.getElementById("intro").style.transition = "opacity 1.5s";
      setTimeout(() => {
        document.getElementById("intro").style.display = "none";
      }, 1500);
    }, 1500);
  }
}

mostrarIntro();

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !entry.target.classList.contains("typed")) {
        const text = entry.target.getAttribute("data-text");
        if (text) {
          typeWriter(entry.target, text, 35);
          entry.target.classList.add("typed");
        }
      }
    });
  },
  { threshold: 0.6 },
);

document.querySelectorAll(".typewriter").forEach((el) => {
  observer.observe(el);
});

function actualizarContador() {
  const inicio = new Date("2025-12-28");
  const hoy = new Date();
  const dias = Math.floor((hoy - inicio) / (1000 * 60 * 60 * 24));
  document.getElementById("contador").innerText =
    "Llevamos " + dias + " días construyendo nuestra historia 💖";
}
actualizarContador();

function irSiguiente(btn) {
  const section = btn.closest("section");
  const next = section.nextElementSibling;
  if (next) next.scrollIntoView({ behavior: "smooth" });
}

const noBtn = document.querySelector(".no");
if (noBtn) {
  noBtn.addEventListener("mouseover", () => {
    noBtn.style.transform = `translate(${Math.random() * 200 - 100}px, ${Math.random() * 150 - 75}px)`;
  });
}

const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");
let musicPlaying = false;

function fadeIn(audio) {
  audio.volume = 0;
  audio.play();
  let vol = 0;
  const interval = setInterval(() => {
    if (vol < 1) {
      vol += 0.05;
      audio.volume = vol;
    } else {
      clearInterval(interval);
    }
  }, 200);
}

musicBtn.addEventListener("click", () => {
  if (!musicPlaying) {
    fadeIn(bgMusic);
    musicBtn.innerText = "⏸️ Pausar";
    musicPlaying = true;
  } else {
    bgMusic.pause();
    musicBtn.innerText = "🎵 Música";
    musicPlaying = false;
  }
});

const yesBtn = document.querySelector(".yes");
if (yesBtn) {
  yesBtn.addEventListener("click", () => {
    const finalScreen = document.createElement("div");
    finalScreen.style.position = "fixed";
    finalScreen.style.top = "0";
    finalScreen.style.left = "0";
    finalScreen.style.width = "100%";
    finalScreen.style.height = "100vh";
    finalScreen.style.display = "flex";
    finalScreen.style.justifyContent = "center";
    finalScreen.style.alignItems = "center";
    finalScreen.style.background = "rgba(0,0,0,0.9)";
    finalScreen.style.color = "white";
    finalScreen.style.textAlign = "center";
    finalScreen.style.padding = "20px";
    finalScreen.style.zIndex = "99999";

    const mensaje = document.createElement("h1");
    finalScreen.appendChild(mensaje);
    document.body.appendChild(finalScreen);

    typeWriter(
      mensaje,
      "💖 Sabía que dirías que sí Jimena... Ti amuuuuu 🥺💕 Gracias por hacer mi vida tan especial ✨",
      50,
    );

    for (let i = 0; i < 50; i++) createHeart();
  });
}

const heartsContainer = document.getElementById("hearts-container");

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = ["💖", "💕", "💘", "💗"][Math.floor(Math.random() * 4)];
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 25 + 15 + "px";
  heart.style.animationDuration = Math.random() * 3 + 3 + "s";
  heartsContainer.appendChild(heart);
  setTimeout(() => heart.remove(), 6000);
}

setInterval(createHeart, 200);
