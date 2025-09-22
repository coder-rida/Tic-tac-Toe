const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("reset");

// 🎵 Load sounds (put the .mp3/.wav files in the same folder)
const clickSound = new Audio("sounds/click.mp3");
const winSound = new Audio("sounds/win.mp3");
const resetSound = new Audio("sounds/reset.mp3");

let currentPlayer = "X";
let gameActive = true;

function handleClick(e) {
  const cell = e.target;
  if (cell.textContent !== "" || !gameActive) return;

  clickSound.play(); // 🔊 play sound on each move
  cell.textContent = currentPlayer;

  if (checkWinner()) {
    statusText.textContent = `${currentPlayer} Wins! 🎉`;
    winSound.play(); // 🔊 play win sound
    gameActive = false;
  } else if ([...cells].every(c => c.textContent !== "")) {
    statusText.textContent = "It's a Draw! 😲";
    gameActive = false;
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `${currentPlayer}'s Turn`;
  }
}

function checkWinner() {
  const winPatterns = [
    [0,1,2], [3,4,5], [6,7,8], // rows
    [0,3,6], [1,4,7], [2,5,8], // columns
    [0,4,8], [2,4,6]           // diagonals
  ];
  return winPatterns.some(pattern => {
    const [a, b, c] = pattern;
    return cells[a].textContent &&
           cells[a].textContent === cells[b].textContent &&
           cells[a].textContent === cells[c].textContent;
  });
}

function resetGame() {
  cells.forEach(cell => cell.textContent = "");
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = "X's Turn";
  resetSound.play(); // 🔊 play reset sound
}

cells.forEach(cell => cell.addEventListener("click", handleClick));
resetBtn.addEventListener("click", resetGame);

// Start fresh
resetGame();
