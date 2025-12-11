// Import necessary modules
import chalk from "chalk";
import { select } from "@inquirer/prompts";

// Display the main menu
export async function showMainMenu(gameState) {
  const action = await select({
    message: "Main Menu",
    choices: [
      { name: "Start Game", value: "start" },
      { name: "See Stats", value: "stats" },
      { name: "Reset Stats", value: "reset" },
      { name: "Quit", value: "quit" },
    ],
  });

  // Handle user selection
  switch (action) {
    case "start":
      await startGame(gameState);
      break;
    case "stats":
      showStats(gameState);
      await select({ 
        message: "Press Enter to go back", 
        choices: [{ name: "Back", value: "back" }] 
      });
      showMainMenu(gameState);
      break;
    case "reset":
      resetGame(gameState);
      console.log(chalk.blue("Stats have been reset."));
      showMainMenu(gameState);
      break;
    case "quit":
      console.log(chalk.green("Thanks for playing! Goodbye!"));
      process.exit(0);
  }
}

// Start a new game round
export async function startGame(gameState) {   
  const choices = ["rock", "paper", "scissors"];

  const computerChoice = choices[Math.floor(Math.random() * choices.length)];
    
  const userChoice = await select({
    message: "Choose your weapon",
    choices: choices.map((choice) => ({ 
      name: choice.charAt(0).toUpperCase() + choice.slice(1), 
      value: choice 
    })),
  });

  // Determine the winner
  const result = determineWinner(userChoice, computerChoice);
  updateStats(result, gameState);

  console.log(chalk.blue(`\nComputer chose: ${computerChoice}`));
  
  if (result === "win") {
    console.log(chalk.green("🎉 You win!"));
  } else if (result === "lose") {
    console.log(chalk.red("💔 You lose!"));
  } else {
    console.log(chalk.yellow("🤝 It's a tie!"));
  }
  
  console.log("");
  showMainMenu(gameState);
}

export function determineWinner(userChoice, computerChoice) {
  const winMap = { 
    rock: "scissors", 
    paper: "rock", 
    scissors: "paper" 
  };
  
  if (userChoice === computerChoice) return "tie";
  return winMap[userChoice] === computerChoice ? "win" : "lose";
}

// Update game statistics based on the result
export function updateStats(result, gameState) {
  if (result === "win") gameState.stats.wins += 1;
  else if (result === "lose") gameState.stats.losses += 1;
  else gameState.stats.ties += 1;
}

// Display the current statistics
export function showStats(gameState) {
  const total = gameState.stats.wins + gameState.stats.losses + gameState.stats.ties;
  
  console.log(chalk.blue("\n📊 Game Statistics:"));
  console.log(chalk.green(`✓ Wins: ${gameState.stats.wins}`));
  console.log(chalk.red(`✗ Losses: ${gameState.stats.losses}`));
  console.log(chalk.yellow(`= Ties: ${gameState.stats.ties}`));
  console.log(chalk.white(`Total Games: ${total}\n`));
}

// Reset the game statistics
export function resetGame(gameState) {
  gameState.stats = { wins: 0, losses: 0, ties: 0 };
}