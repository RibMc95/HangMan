export default function ChosenLetters({ letters }) {
    return (
        <section className="chosen-letters" aria-label="Chosen letters">
            <h2>Chosen Letters</h2>
            <p>{letters.length ? letters.join(', ') : 'None yet'}</p>
        </section>
    );
}
