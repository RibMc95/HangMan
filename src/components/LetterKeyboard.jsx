const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export default function LetterKeyboard({ chosenLetters, onSelectLetter, disabled }) {
    return (
        <section className="keyboard" aria-label="Letter keyboard">
            {ALPHABET.map((letter) => {
                const wasChosen = chosenLetters.includes(letter);
                return (
                    <button
                        key={letter}
                        type="button"
                        className="letter-button"
                        onClick={() => onSelectLetter(letter)}
                        disabled={disabled || wasChosen}
                        aria-pressed={wasChosen}
                    >
                        {letter}
                    </button>
                );
            })}
        </section>
    );
}
