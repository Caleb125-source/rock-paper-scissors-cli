#!/usr/bin/env node
// The shebang line above allows this script to be run as a CLI tool

// Import necessary modules
import { program } from "commander";
import chalk from "chalk";
import gameState from "../src/lib/state.js";
import { showMainMenu } from "../src/lib/gameLogic.js";

console.log(chalk.bold.cyan("\n 🪨  📄  ✂️  Rock Paper Scissors CLI  ✂️  📄  🪨\n"));

// Display the main menu when the program starts
showMainMenu(gameState);
// Read and parse command-line arguments
program.parse(process.argv);