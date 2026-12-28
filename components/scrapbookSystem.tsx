// Plant Log's design system in miniature: its colors and a few of its pieces,
// drawn with the app's own values (src/theme.css in plant-log). The card
// around them is the portfolio's.

const COLORS = [
    { name: "Green", value: "#1f5803" },
    { name: "Sage", value: "#b1c9a6" },
    { name: "Paper", value: "#fffaf2" },
    { name: "Kraft", value: "#d9b283" },
    { name: "Water", value: "#3f8fb5" },
    { name: "Sun", value: "#e0a021" },
];

function ScrapbookSystem() {
    return (
        <section className="scrapbook-system">
            <p>
                Inspired by a scrapbook: tape, kraft tags, and handwriting. Every color,
                shadow, and type size comes from one shared file.
            </p>
            <ul className="scrapbook-colors" aria-label="Colors">
                {COLORS.map(({ name, value }) => (
                    <li key={name}>
                        <span style={{ backgroundColor: value }} />
                        {name}
                    </li>
                ))}
            </ul>
            <div className="scrapbook-pieces">
                <span className="scrapbook-tape">Tape</span>
                <span className="scrapbook-tag">Kraft tag</span>
                <span className="scrapbook-button">Button</span>
                <span className="scrapbook-hand">Handwriting</span>
            </div>
        </section>
    );
}

export default ScrapbookSystem;
