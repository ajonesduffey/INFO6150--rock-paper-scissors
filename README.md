# Rock-Paper-Scissors: Best of 3

A browser-based Rock-Paper-Scissors game built for **INFO6150 - UI/UX Web Design and Development**. You play against the computer, which picks at random. The first side to win 2 rounds takes the match. The project shows semantic HTML, a CSS Grid/Flexbox layout with accessible button states, and JavaScript game logic driven by DOM click events.

## Features

- Play **Rock**, **Paper** or **Scissors** against a random computer opponent
- Best-of-3 match: first to 2 wins takes the game
- Tied rounds don't count toward either score
- Score resets automatically after each match, so a new game starts right away
- Round results, running score, and match winner are logged to the browser console

## How to Play

1. Open the game in a browser (see **Running the Game** below).
2. Open the developer console: `F12`, or `Cmd + Option + J` on Mac / `Ctrl + Shift + J` on Windows.
3. Click a button. The console shows both choices, the round winner, and the current score.
4. Keep playing until someone reaches 2 wins. The match winner is announced and the score resets.

## Project Structure

```
/
├── game.html        # Page markup: header, game controls, footer
├── css/
│   └── styles.css   # Layout, button styles, interaction states
└── js/
    └── game.js      # Game logic and button event handling
```

## How It Works

### JavaScript (`game.js`)

| Function | Purpose |
|---|---|
| `getComputerChoice()` | Returns a random choice: Rock, Paper or Scissors |
| `getRoundWinner(user, computer)` | Returns `'tie'`, `'user'` or `'computer'` |
| `playRound(userChoice)` | Runs one round, updates the score, logs results, and checks for a match winner |
| `resetGame()` | Sets both scores back to 0 |

Winners are decided with a lookup object (`winsAgainst`) that maps each choice to the one it beats, instead of a chain of `if` statements. All the code runs inside an IIFE (immediately invoked function expression) in strict mode, so none of its variables leak into the global scope.

### CSS (`styles.css`)

- **CSS Grid** page layout (`auto 1fr auto`), so the header and footer stay at the top and bottom while the controls fill the space between
- **Flexbox** centers the buttons and lets them wrap on narrow screens
- Button states for **hover** (colors invert), **focus-visible** (blue outline for keyboard users) and **active** (slight press effect)
- A global `box-sizing: border-box` reset for consistent sizing

## Concepts Demonstrated

- Semantic HTML5 elements (`header`, `main`, `section`, `footer`)
- Keeping structure, presentation and behavior in separate files
- DOM selection with `getElementById` and `addEventListener`
- Arrow functions, template literals, and `const`/`let` scoping
- Object lookups to simplify conditional logic
- IIFE pattern and `"use strict"`
- CSS Grid, Flexbox, and accessible focus styles

## Running the Game

The stylesheet and script use root-relative paths (`/css/styles.css`, `/js/game.js`). If you open `game.html` straight from your file system, the page will load without styles or game logic. Serve it from a local server instead:

**VS Code:** install the Live Server extension, right-click `game.html`, and choose **Open with Live Server**.

**Python:**
```bash
python3 -m http.server 8000
```
Then go to `http://localhost:8000/game.html`.

## Author

Alex Jones-Duffey
