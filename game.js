console.log("Welcome to Tic-Tac-Toe! Enjoy!");

let cells = document.getElementsByTagName("TD");
let subtitle = document.getElementById("subtitle");

let noughtsTurn = true;
let gameIsOver = false;

for (let i = 0; i < cells.length; i++) {
  cells[i].onclick = cellClicked;
}

function cellClicked(e) {
  let cell = e.target;
  console.log("Current turn:", noughtsTurn ? "O" : "X")

  if (cell.innerHTML === "" && !gameIsOver) {
    let symbol = noughtsTurn ? "O" : "X";
    cell.innerHTML = symbol;

    if (checkForWin(symbol)) {
      subtitle.innerText = `${symbol} WON! 🎉`;
      gameIsOver = true;
    } else {
      noughtsTurn = !noughtsTurn;
      subtitle.innerText = noughtsTurn ? "O's turn" : "X's turn";
    }
  }
}

function checkForWin(symbol) {
  // HORIZONTAL LINES
  if (
  cells[0].innerHTML == symbol && 
  cells[1].innerHTML == symbol && 
  cells[2].innerHTML == symbol)
    gameIsOver = true

  else if (
  cells[3].innerHTML == symbol && 
  cells[4].innerHTML == symbol && 
  cells[5].innerHTML == symbol)
    gameIsOver = true

  else if (
  cells[6].innerHTML == symbol && 
  cells[7].innerHTML == symbol && 
  cells[8].innerHTML == symbol)
    gameIsOver = true

  // VERTICAL LINES
  else if (
  cells[0].innerHTML == symbol && 
  cells[3].innerHTML == symbol && 
  cells[6].innerHTML == symbol) 
     gameIsOver = true 
  
  else if (
  cells[1].innerHTML == symbol && 
  cells[4].innerHTML == symbol && 
  cells[7].innerHTML == symbol) 
     gameIsOver = true 

  else if (
  cells[2].innerHTML == symbol && 
  cells[5].innerHTML == symbol && 
  cells[8].innerHTML == symbol)
    gameIsOver = true
  

  // DIAGONAL LINES
  else if (
  cells[0].innerHTML == symbol && 
  cells[4].innerHTML == symbol && 
  cells[8].innerHTML == symbol) 
    return (gameIsOver = true)
  
  else if (
  cells[2].innerHTML == symbol && 
  cells[4].innerHTML == symbol && 
  cells[6].innerHTML == symbol) 
   gameIsOver = true;
     
  

  // Show the winner if game is over
  if (gameIsOver) {
    subtitle.innerText = `${symbol} WON! 🎉`;
    return true;
  }

  return false;
}
