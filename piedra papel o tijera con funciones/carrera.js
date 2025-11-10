// --- Elementos del DOM ---
const playerDisplay = document.getElementById('player-display');
const computerDisplay = document.getElementById('computer-display');
const resultDisplay = document.getElementById('result');
const playerScoreDisplay = document.getElementById('player-score');
const computerScoreDisplay = document.getElementById('computer-score');
const choiceButtons = document.querySelectorAll('.choice-button');
const resetButton = document.getElementById('reset-button');
const winSound = document.getElementById('win-sound');
const loseSound = document.getElementById('lose-sound');

// --- Variables ---
const CHOICES = ['Piedra', 'Papel', 'Tijeras'];
const EMOJIS = { 'Piedra': '✊', 'Papel': '✋', 'Tijeras': '✌️' };
let playerScore = 0;
let computerScore = 0;

// --- Listeners ---
choiceButtons.forEach(btn => btn.addEventListener('click', () => playGame(btn.id)));
resetButton.addEventListener('click', resetGame);

// --- Funciones ---
function playGame(playerChoice) {
  const playerChoiceName = {
    rock: 'Piedra',
    paper: 'Papel',
    scissors: 'Tijeras'
  }[playerChoice];

  if (!playerChoiceName) return;

  const computerChoiceName = getComputerChoice();

  playerDisplay.textContent = EMOJIS[playerChoiceName];
  computerDisplay.textContent = EMOJIS[computerChoiceName];

  playerDisplay.classList.add('animate');
  computerDisplay.classList.add('animate');
  setTimeout(() => {
    playerDisplay.classList.remove('animate');
    computerDisplay.classList.remove('animate');
  }, 200);

  const result = determineWinner(playerChoiceName, computerChoiceName);
  resultDisplay.textContent = result.text;
  resultDisplay.className = result.className;

  if (result.className === "winner") {
    playEffect("win");
  } else if (result.className === "loser") {
    playEffect("lose");
  }

  updateScore();
}

function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * CHOICES.length);
  return CHOICES[randomIndex];
}

function determineWinner(playerChoice, computerChoice) {
  if (playerChoice === computerChoice)
    return { text: "¡Empate 🤝!", className: "" };

  if (
    (playerChoice === 'Piedra' && computerChoice === 'Tijeras') ||
    (playerChoice === 'Papel' && computerChoice === 'Piedra') ||
    (playerChoice === 'Tijeras' && computerChoice === 'Papel')
  ) {
    playerScore++;
    return { text: "¡Ganaste 🎉!", className: "winner" };
  } else {
    computerScore++;
    return { text: "¡Perdiste 😢!", className: "loser" };
  }
}

function updateScore() {
  playerScoreDisplay.textContent = playerScore;
  computerScoreDisplay.textContent = computerScore;
}

function resetGame() {
  playerScore = 0;
  computerScore = 0;
  updateScore();
  playerDisplay.textContent = '❓';
  computerDisplay.textContent = '❓';
  resultDisplay.textContent = '¡Haz tu elección!';
  resultDisplay.className = '';
}

function playEffect(type) {
  const sound = type === "win" ? winSound : loseSound;
  sound.currentTime = 0;
  sound.play();

  for (let i = 0; i < 15; i++) {
    createParticle(type === "win" ? "var(--win)" : "var(--lose)");
  }
}

function createParticle(color) {
  const particle = document.createElement("div");
  particle.classList.add("particle");
  particle.style.background = color;
  const angle = Math.random() * 2 * Math.PI;
  const distance = Math.random() * 150 + 50;
  const x = Math.cos(angle) * distance + "px";
  const y = Math.sin(angle) * distance + "px";
  particle.style.setProperty("--x", x);
  particle.style.setProperty("--y", y);
  document.body.appendChild(particle);
  setTimeout(() => particle.remove(), 1000);
}
