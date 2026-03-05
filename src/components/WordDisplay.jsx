import LetterBox from './LetterBox';

export default function WordDisplay({ word, chosenLetters, revealWord }) {
    return (
        <section className="word-section" aria-label="Word to guess">
            {word.split('').map((letter, index) => {
                const isVisible = revealWord || chosenLetters.includes(letter);
                return <LetterBox key={`${letter}-${index}`} letter={letter} isVisible={isVisible} />;
            })}
        </section>
    );
}
