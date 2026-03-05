import { useMemo, useState } from 'react';
import HangmanImage from './components/HangmanImage';
import LetterKeyboard from './components/LetterKeyboard';
import WordDisplay from './components/WordDisplay';
import ChosenLetters from './components/ChosenLetters';
import GameModal from './components/GameModal';
import { WORDS } from './data/words';
import './App.css';

const MAX_WRONG_GUESSES = 5;

function getRandomWord() {
    return WORDS[Math.floor(Math.random() * WORDS.length)];
}

export default function App() {
    const [word, setWord] = useState(() => getRandomWord());
    const [chosenLetters, setChosenLetters] = useState([]);

    const wrongGuesses = useMemo(
        () => chosenLetters.filter((letter) => !word.includes(letter)).length,
        [chosenLetters, word]
    );

    const isWon = useMemo(
        () => word.split('').every((letter) => chosenLetters.includes(letter)),
        [chosenLetters, word]
    );

    const isLost = wrongGuesses >= MAX_WRONG_GUESSES;
    const isGameOver = isWon || isLost;

    const onSelectLetter = (letter) => {
        if (isGameOver || chosenLetters.includes(letter)) {
            return;
        }
        setChosenLetters((prev) => [...prev, letter]);
    };

    const startNewGame = () => {
        setWord(getRandomWord());
        setChosenLetters([]);
    };

    return (
        <main className="app-shell">
            <h1>Hangman</h1>
            <p className="subtitle">Guess the word before you run out of lives.</p>

            <section className="game-board" aria-label="Hangman game board">
                <HangmanImage wrongGuesses={wrongGuesses} />
                <WordDisplay word={word} chosenLetters={chosenLetters} revealWord={isLost} />
            </section>

            <ChosenLetters letters={chosenLetters} />

            <LetterKeyboard
                chosenLetters={chosenLetters}
                onSelectLetter={onSelectLetter}
                disabled={isGameOver}
            />

            <button className="new-game-button" type="button" onClick={startNewGame}>
                New Game
            </button>

            <GameModal
                open={isGameOver}
                won={isWon}
                word={word}
                onPlayAgain={startNewGame}
            />
        </main>
    );
}
