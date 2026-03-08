# Rock Paper Scissors – Angular Game

A simple **Rock–Paper–Scissors game** built with Angular.
Users log in with a username, play against the computer, and their high score is saved in `localStorage`.

How It Works

The user enters a username on the login page.

The username is stored in localStorage using the SessionService.

After login, the user is redirected to the game page.

The player selects:

Rock

Paper

Scissors

The CPU randomly selects its choice.

The result is calculated and the score is updated.

The highest score is saved using the StorageService.

Game Rules

Rock beats Scissors

Scissors beats Paper

Paper beats Rock

Draw if both choices are the same

Score rules:

Win → +1 point

Lose → −1 point

Draw → 0 points

The highest score is saved for each user.

## Author

Angular learning project.
