let currentPlayer = "X";
let board = ["","","","","","","","",""];
let gameOver = false;

const winningPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

function makeMove(cell,index){

    if(board[index] !== "" || gameOver){
        return;
    }

    board[index] = currentPlayer;
    cell.innerText = currentPlayer;

    if(checkWinner()){
        document.getElementById("status").innerText =
        currentPlayer + " Wins!";
        gameOver = true;
        return;
    }

    if(!board.includes("")){
        document.getElementById("status").innerText =
        "Match Draw!";
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    document.getElementById("status").innerText =
    "Player " + currentPlayer + " Turn";
}

function checkWinner(){

    for(let pattern of winningPatterns){

        let [a,b,c] = pattern;

        if(
            board[a] &&
            board[a] === board[b] &&
            board[a] === board[c]
        ){
            return true;
        }
    }

    return false;
}

function resetGame(){

    board = ["","","","","","","","",""];
    gameOver = false;
    currentPlayer = "X";

    document.querySelectorAll(".cell")
    .forEach(cell => cell.innerText = "");

    document.getElementById("status").innerText =
    "Player X Turn";
}