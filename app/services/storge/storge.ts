import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StorageService {

  // Key used to store all player data in localStorage
  private key = 'players';

  // Retrieve all stored players from localStorage
  private getPlayers(): any {
    return JSON.parse(localStorage.getItem(this.key) || '{}');
  }

  // Persist updated player data to localStorage
  private savePlayers(players: any) {
    localStorage.setItem(this.key, JSON.stringify(players));
  }

  // Get the saved high score for a specific user
  getHighScore(username: string): number {
    const players = this.getPlayers();
    return players[username]?.highScore || 0;
  }

  // Update high score if the new score is higher
  updateHighScore(username: string, newScore: number) {
    const players = this.getPlayers();

    // Initialize player record if it doesn't exist
    if (!players[username]) {
      players[username] = { highScore: 0, lastUpdated: Date.now() };
    }

    // Save new high score only if it beats the current one
    if (newScore > players[username].highScore) {
      players[username].highScore = newScore;
      players[username].lastUpdated = Date.now();
      this.savePlayers(players);
    }
  }
}