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
console.log(getComputerChoice());

function getHumanChoice(){
    let input = prompt(("Please enter your choice:"));
    return input;
}
console.log(getHumanChoice());



function playRound(humanChoice, computerChoice){
    const choice = humanChoice.toLowerCase();

    if(choice == "rock" && computerChoice == "rock" || choice == "paper" && computerChoice == "paper" || choice == "scissors" && computerChoice == "scissors"){
        console.log("Even match! Try again to win!");
    }
    if(choice == "rock" && computerChoice == "scissors" || choice == "paper" && computerChoice == "rock" || choice == "scissors" && computerChoice == "paper"){
        humanScore++;
        console.log("Amazing! You crushed it!");
    }
    if(choice == "rock" && computerChoice == "paper" || choice == "paper" && computerChoice == "scissors" || choice == "scissors" && computerChoice == "rock"){
        computerScore++;
        console.log("You lost! Try again!");
    }
}

playRound(getHumanChoice(), getComputerChoice());