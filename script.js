function getComputerChoice() {
    let coups = ["rock", "paper", "scissors"];
    let choice = coups[Math.floor(Math.random() * coups.length)];
    return choice
}

function getHumanChoice(){
    let choice = prompt("What's your choice ? : ")
    return choice
}

function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        console.log("Egalite !");
    } else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
  (humanChoice === "scissors" && computerChoice === "paper")
) {
  humanScore += 1;
  console.log("Your score : ",humanScore);
  console.log("Computer score : ",computerScore);
} else {
  computerScore +=1;
  console.log("Your score : ",humanScore);
  console.log("Computer score : ",computerScore);
}
}

function playGame(tour) {
    for (let i=tour; i>0; i--){
        let humanChoice = getHumanChoice().toLowerCase()
        let computerChoice = getComputerChoice()
        playRound(humanChoice, computerChoice)}
        
}

let humanScore = 0
let computerScore = 0
let tour = prompt("How many rounds do you want to play ?: ")
playGame(tour) 