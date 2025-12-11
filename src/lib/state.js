//This file tracks the player's statistics across multiple rounds of the game.

// Object holds all the game related data
const gameState = {
  stats: {
    wins: 0,
    losses: 0,
    ties: 0,
  },
// Flag to indicate if the game is over
  over: false,
};

// Export the gameState object for use in other modules
export default gameState;