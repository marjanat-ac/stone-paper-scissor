let userscore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScore = document.querySelector("#user-score");
const compScore = document.querySelector("#comp-score");

// function for computer choice

const genCompChoice = () => {
    const options = ["stone", "paper", "scissors"];
    const randIDX = Math.floor(Math.random()*3);                      //for selecting random (0-2) index option from the array 
    return options[randIDX];
}

// draw game function
const drawGame = () => {
    console.log("Game was Draw");
    msg.innerText = "Game was Draw";
    msg.style.backgroundColor = "darkslategray";
}

// function for showing winner 

const showWinner = (userWin, userchoice, compchoice) => {
    if (userWin){
        userscore++;
        userScore.innerText = userscore;
        console.log("You Win");
        msg.innerText = `You Won! Your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor = "green" ;
    } else {
        compscore++;
        compScore.innerText = compscore;
        console.log("You Lose");
        msg.innerText = `You Lose. ${compchoice} beats your ${userchoice}`;
        msg.style.backgroundColor = "darkred" ; 
    }
}

const playGame = (userchoice) => {
    console.log(`Your Choice = ${userchoice}`);
    const compchoice = genCompChoice();
    console.log(`Computer Choice = ${compchoice}`);

    //Draw condition
    if (userchoice === compchoice){
        drawGame();
    } else {
        let userWin = true;
        if (userchoice === "stone"){
            // computer choices: paper or scissors 
            userWin = compchoice === "paper" ? false : true;
        } else if (userchoice === "paper"){
            // computer choices: stone or scissors
            userWin = compchoice === "scissors" ? false : true;
        } else {
            // user choice: scissors, computer choice: paper or stone
            userWin = compchoice === "stone" ? false : true;
        }
        showWinner(userWin, userchoice, compchoice);
    }
}

// function for user choice
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id");
        playGame(userchoice);
    })
})