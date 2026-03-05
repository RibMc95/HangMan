export default function HangmanImage({ wrongGuesses }) {
    const safeGuessCount = Math.min(Math.max(wrongGuesses, 0), 5);
    const imagePath = `/images/hangman-${safeGuessCount}.svg`;

    return (
        <figure className="hangman-figure">
            <img src={imagePath} alt={`Hangman status ${safeGuessCount} of 5 wrong guesses`} />
        </figure>
    );
}
