let humanScore = 0;
let computerScore = 0;

function getComputerChoice(){
    let result =Math.floor(Math.random()*3);
    if(result === 0){
        return "rock";
    }
    else if(result === 1){
        return "paper";
    }
    else{
        return "scissors";
    }
}

function getHumanChoice(){
    let input = prompt(("Please enter your choice:"));
    return input;
}

function playRound(humanChoice, computerChoice){
    const choice = humanChoice.toLowerCase();

    if(choice == "rock" && computerChoice == "rock" || choice == "paper" && computerChoice == "paper" || choice == "scissors" && computerChoice == "scissors"){
        return "Even match! Try again to win!";
    }
    if(choice == "rock" && computerChoice == "scissors" || choice == "paper" && computerChoice == "rock" || choice == "scissors" && computerChoice == "paper"){
        return "Amazing! You crushed it!";
    }
    if(choice == "rock" && computerChoice == "paper" || choice == "paper" && computerChoice == "scissors" || choice == "scissors" && computerChoice == "rock"){
        return "You lost! Try again!";
    }
}

function playGame() {
    for(let i=0; i<5; i++){
        let playerChoice = getHumanChoice();
        let cpuChoice = getComputerChoice();
        console.log("Player choice: "+playerChoice);
        console.log("Computer choice: "+cpuChoice);
        console.log("\n");
        if(playRound(playerChoice, cpuChoice) === "Amazing! You crushed it!"){
            humanScore++;
        }
        else if(playRound(playerChoice, cpuChoice) === "You lost! Try again!"){
            computerScore++;
        }
        else{
            continue;
        }
    }
    if(humanScore == computerScore){
        console.log("Draw!");
        console.log("You: "+" "+humanScore+ " "+"Computer: "+ " "+ computerScore);
    }
    else if(humanScore > computerScore){
        console.log("You won!");
        console.log("You: "+" "+humanScore+ " "+"Computer: "+ " "+ computerScore);
    }
    else{
        console.log("You lost!");
        console.log("You: "+" "+humanScore+ " "+"Computer: "+ " "+ computerScore);
    }
}
playGame();