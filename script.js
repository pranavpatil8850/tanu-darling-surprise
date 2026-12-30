const openBtn = document.getElementById("openBtn");
const replayBtn = document.getElementById("replayBtn");

const welcomeScreen = document.getElementById("welcomeScreen");
const bouquetScreen = document.getElementById("bouquetScreen");

const bouquetStage = document.getElementById("bouquetStage");
const bouquetHeading = document.getElementById("bouquetHeading");
const statusMessage = document.getElementById("statusMessage");
const loveMessage = document.getElementById("loveMessage");
const petalsContainer = document.getElementById("petals");

let timers = [];

// Background floating petals
function createPetals() {
  const symbols = ["✿", "❀", "♡", "🌸"];

  for (let i = 0; i < 14; i++) {
    const petal = document.createElement("span");

    petal.className = "petal";

    petal.textContent = symbols[Math.floor(Math.random() * symbols.length)];

    petal.style.left = Math.random() * 100 + "%";

    petal.style.animationDelay = Math.random() * 10 + "s";

    petal.style.animationDuration = 9 + Math.random() * 5 + "s";

    petal.style.fontSize = 12 + Math.random() * 13 + "px";

    petalsContainer.appendChild(petal);
  }
}

createPetals();

// Clear old timers whenever animation restarts
function clearTimers() {
  timers.forEach((timer) => clearTimeout(timer));

  timers = [];
}

// Schedule animation captions
function schedule(seconds, callback) {
  const timer = setTimeout(callback, seconds * 1000);

  timers.push(timer);
}

// Complete bouquet animation
function createBouquet() {
  clearTimers();

  // Reset previous animation
  bouquetStage.classList.remove("playing", "complete");

  loveMessage.classList.remove("show");

  replayBtn.classList.remove("visible");

  bouquetHeading.innerHTML = "A little something <span>for you...</span>";

  statusMessage.textContent = "Let's create something beautiful.";

  // Force browser to reset CSS animations
  void bouquetStage.offsetWidth;

  // Begin fresh animation
  bouquetStage.classList.add("playing");

  // Animation captions
  schedule(2, () => {
    statusMessage.textContent = "Growing little flowers with love... 🌱";
  });

  schedule(4, () => {
    statusMessage.textContent = "Look at these beautiful tulips blooming! 🌷";
  });

  schedule(5.5, () => {
    statusMessage.textContent = "Adding a little greenery and softness... 💚";
  });

  schedule(6.5, () => {
    statusMessage.textContent = "Now let's wrap these flowers beautifully...";
  });

  schedule(8, () => {
    statusMessage.textContent = "Tying a little bow, just for you... 🎀";
  });

  schedule(9.7, () => {
    statusMessage.textContent = "Your special bouquet is almost ready! ✨";
  });

  // Final reveal
  schedule(10.7, () => {
    bouquetStage.classList.add("complete");

    bouquetHeading.innerHTML = "A bouquet <span>just for you! 💜</span>";

    statusMessage.textContent = "Every flower carries a little bit of my love.";

    loveMessage.classList.add("show");

    replayBtn.classList.add("visible");
  });
}

// Open the surprise
openBtn.addEventListener("click", () => {
  welcomeScreen.style.display = "none";

  bouquetScreen.style.display = "block";

  createBouquet();

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// Replay the complete bouquet-making animation
replayBtn.addEventListener("click", () => {
  createBouquet();

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
const loveLetterBtn = document.getElementById("loveLetterBtn");
const loveLetter = document.getElementById("loveLetter");

loveLetterBtn.addEventListener("click", () => {
  loveLetter.classList.toggle("hidden");

  loveLetterBtn.textContent = loveLetter.classList.contains("hidden")
    ? "💌 Open My Love Letter"
    : "💜 Close My Love Letter";
});
const musicBtn = document.getElementById("musicBtn");
const backgroundMusic = document.getElementById("backgroundMusic");

musicBtn.addEventListener("click", () => {
  if (backgroundMusic.paused) {
    backgroundMusic.play();
    musicBtn.textContent = "⏸ Pause Tum Se Hi";
  } else {
    backgroundMusic.pause();
    musicBtn.textContent = "🎶 Play Tum Se Hi";
  }
});
const secretBtn = document.getElementById("secretBtn");
const secretMessage = document.getElementById("secretMessage");

secretBtn.addEventListener("click", () => {
  secretMessage.classList.toggle("hidden");

  secretBtn.textContent = secretMessage.classList.contains("hidden")
    ? "❤️"
    : "💜";
});
/* FLOATING HEARTS */

function createFloatingHeart() {
  const heart = document.createElement("span");

  heart.className = "floating-heart";
  heart.textContent = ["💜", "💕", "❤️", "💗"][Math.floor(Math.random() * 4)];

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = 15 + Math.random() * 20 + "px";
  heart.style.animationDuration = 5 + Math.random() * 5 + "s";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 10000);
}

setInterval(createFloatingHeart, 1200);
/* FINAL SURPRISE REVEAL */

const finalSurpriseBtn = document.getElementById("finalSurpriseBtn");
const finalSurprise = document.getElementById("finalSurprise");

finalSurpriseBtn.addEventListener("click", () => {
  finalSurprise.classList.remove("hidden");

  finalSurpriseBtn.style.display = "none";

  // Create a shower of floating hearts ❤️
  for (let i = 0; i < 30; i++) {
    setTimeout(() => {
      createFloatingHeart();
    }, i * 120);
  }

  // Bring the final message into view
  finalSurprise.scrollIntoView({
    behavior: "smooth",
    block: "center",
  });
});
