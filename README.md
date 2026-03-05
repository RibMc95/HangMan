# HangMan React Game

A browser-based Hangman game built with React + Vite, featuring a 90's UI theme, keyboard letter guessing, and win/loss game flow.
docker image id: a302c3854b85
## Highlights

- React component architecture with reusable UI parts
- Random word selection from a local word bank
- 5-life gameplay with 6 hangman image states (`0` to `5` wrong guesses)
- On-screen A-Z keyboard with disabled guessed letters
- Chosen-letter tracking display
- Endgame modal with replay action
- "New Game" reset at any time
- Dockerized for easy local/container run

## Tech Stack

- React 18
- Vite 6
- Plain CSS (`App.css` + `index.css`)
- Docker (Node 20 Alpine image)

## Project Structure

```text
HangMan/
  public/
    images/
      hangman-0.svg ... hangman-5.svg
  src/
    components/
      ChosenLetters.jsx
      GameModal.jsx
      HangmanImage.jsx
      LetterBox.jsx
      LetterKeyboard.jsx
      WordDisplay.jsx
    data/
      words.js
    App.jsx
    App.css
    index.css
    main.jsx
  Dockerfile
  package.json
  README.md
```

## Run Locally

```bash
npm install
npm run dev
```

Open: `http://localhost:5173`

## Production Build

```bash
npm run build
npm run preview
```

## Docker

### Build and run locally

```bash
docker build -t hangman-react-game:latest .
docker run --rm -p 5173:5173 hangman-react-game:latest
```

Open: `http://localhost:5173`

### Pull from Docker Hub

```bash
docker pull ribbers95/hangman-react-game:latest
docker run --rm -p 5173:5173 ribbers95/hangman-react-game:latest
```

## Gameplay Rules

- Start with 5 lives.
- Each incorrect letter guess increases the hangman stage.
- Guess all letters to win.
- Reach 5 wrong guesses to lose.
- Use `New Game` or `Play Again` to restart with a new random word.

## Components

- `App`: Game state, win/loss logic, and reset behavior
- `HangmanImage`: Renders image by wrong-guess count
- `WordDisplay`: Displays hidden/revealed letters
- `LetterBox`: Single letter cell UI
- `LetterKeyboard`: A-Z input buttons
- `ChosenLetters`: Shows all picked letters
- `GameModal`: Endgame dialog with replay option

## Notes

- Word data is defined in `src/data/words.js`.
- Word list is uppercase to match keyboard input.
- Theme styles live in `src/index.css` and `src/App.css`.
