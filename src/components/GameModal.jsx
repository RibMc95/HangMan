export default function GameModal({ open, won, word, onPlayAgain }) {
    if (!open) {
        return null;
    }

    return (
        <div className="modal-overlay" role="presentation">
            <section
                className="modal-card"
                role="dialog"
                aria-modal="true"
                aria-label={won ? 'You won' : 'You lost'}
            >
                <h2>{won ? 'You Won! 🎉' : 'You Lost 😢'}</h2>
                <p>The word was: {word}</p>
                <button type="button" className="new-game-button" onClick={onPlayAgain}>
                    Play Again
                </button>
            </section>
        </div>
    );
}
