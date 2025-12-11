/* eslint-env jest */
// Import the functions to test
import { determineWinner, updateStats } from '../src/lib/gameLogic.js';

describe('determineWinner', () => {
  test('rock beats scissors', () => {
    expect(determineWinner('rock', 'scissors')).toBe('win');
  });

  test('scissors loses to rock', () => {
    expect(determineWinner('scissors', 'rock')).toBe('lose');
  });

  test('paper beats rock', () => {
    expect(determineWinner('paper', 'rock')).toBe('win');
  });

  test('same choices result in a tie', () => {
    expect(determineWinner('rock', 'rock')).toBe('tie');
    expect(determineWinner('paper', 'paper')).toBe('tie');
    expect(determineWinner('scissors', 'scissors')).toBe('tie');
  });
});

describe('updateStats', () => {
  let gameState;

  beforeEach(() => {
    // reset the gameState before each test
    gameState = {
      stats: { wins: 0, losses: 0, ties: 0 }
    };
  });

  test('increments wins', () => {
    updateStats('win', gameState);
    expect(gameState.stats.wins).toBe(1);
    expect(gameState.stats.losses).toBe(0);
    expect(gameState.stats.ties).toBe(0);
  });

  test('increments losses', () => {
    updateStats('lose', gameState);
    expect(gameState.stats.losses).toBe(1);
    expect(gameState.stats.wins).toBe(0);
    expect(gameState.stats.ties).toBe(0);
  });

  test('increments ties', () => {
    updateStats('tie', gameState);
    expect(gameState.stats.ties).toBe(1);
    expect(gameState.stats.wins).toBe(0);
    expect(gameState.stats.losses).toBe(0);
  });
});
