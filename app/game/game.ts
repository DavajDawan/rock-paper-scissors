import { Component, OnInit } from '@angular/core';
import { SessionService } from '../services/session/session';
import { StorageService } from '../services/storge/storge';

@Component({
  selector: 'app-game',
  imports: [],
  templateUrl: './game.html',
  styleUrl: './game.css',
})
export class Game implements OnInit {

  // Available choices in the game
  choices = ['rock', 'paper', 'scissors'];

  // Current user
  username!: string;

  // Current round state
  playerChoice = '';
  cpuChoice = '';
  result = '';

  // Score tracking
  score = 0;
  sessionHighScore = 0;
  savedHighScore = 0;

  constructor(
    private session: SessionService,
    private storage: StorageService
  ) {}

  ngOnInit() {
    // Retrieve logged-in user
    this.username = this.session.getUser()!;

    // Load persisted high score for this user
    this.savedHighScore = this.storage.getHighScore(this.username);
  }

  play(choice: string) {

    // Store player's choice
    this.playerChoice = choice;

    // Randomly select CPU choice
    this.cpuChoice = this.choices[Math.floor(Math.random() * 3)];

    // Determine round result
    this.result = this.getResult();

    // Update score based on result
    if (this.result === 'win') {
      this.score++;
    } else if (this.result === 'lose') {
      this.score--; // Game rule: allow negative score
    }

    // Update high score if current session beats it
    if (this.score > this.sessionHighScore) {
      this.sessionHighScore = this.score;

      // Persist new high score
      this.storage.updateHighScore(this.username, this.sessionHighScore);
      this.savedHighScore = this.sessionHighScore;
    }
  }

  // Determine outcome of the round
  getResult(): string {

    // Same choice results in a draw
    if (this.playerChoice === this.cpuChoice) return 'draw';

    // Player winning combinations
    if (
      (this.playerChoice === 'rock' && this.cpuChoice === 'scissors') ||
      (this.playerChoice === 'paper' && this.cpuChoice === 'rock') ||
      (this.playerChoice === 'scissors' && this.cpuChoice === 'paper')
    ) {
      return 'win';
    }

    // All other cases mean the player loses
    return 'lose';
  }
}