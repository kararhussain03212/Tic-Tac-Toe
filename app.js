let boxes = document.querySelectorAll(".box");
let resetBtn = document.getElementById("reset-btn");
let newGameBtn = document.getElementById("new-game");
let winnerDisplay = document.querySelector("#result");
let resultContainer = document.querySelector(".res-sec")

let turnO = true;

const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

const ResetBtn = () =>{
    turnO = true;
    enableBoxes();
    resultContainer.classList.add("hide")
    
}
const showWinner = (winner) =>{
    winnerDisplay.innerText = `Congratulation, Player ${winner} Wins!`;
    resultContainer.classList.remove("hide");
    disabledBoxes();
}

boxes.forEach((box, index) => {
    box.addEventListener("click", () => {
        console.log("clicked")
        if (turnO) {  // Player O
            box.innerHTML = "O"
            turnO = false;
        } else       // Player X
        {
            box.innerHTML = "X"
            turnO = true;
        }
        box.disabled = true

        checkWinner();
    });
})

const disabledBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};
const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerHTML = ""
    }
};

const checkWinner = () => {
    for (let pattern of winPatterns) {
        let pos1Val = boxes[pattern[0]].innerHTML;
        let pos2Val = boxes[pattern[1]].innerHTML;
        let pos3Val = boxes[pattern[2]].innerHTML;
        if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
            if (pos1Val === pos2Val && pos2Val === pos3Val) {
                showWinner(pos1Val);
                
            }
        }
    }
}

newGameBtn.addEventListener('click', ResetBtn);
resetBtn.addEventListener('click', ResetBtn);