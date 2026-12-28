// A redesign, one screen per card: what changed and why, then the old and new
// versions side by side. They're figures in a ProcessGallery, so a click opens
// one large and the arrows flip between the two.

import type { Comparison } from "../data/codingProjects";
import ProcessGallery from "./processGallery";

function BeforeAfter({ comparisons }: { comparisons: Comparison[] }) {
    return (
        <section className="case-list">
            {comparisons.map(({ name, body, before, after }) => (
                <div key={name} className="before-after">
                    <h3>{name}</h3>
                    <p>{body}</p>
                    <ProcessGallery
                        layout="pair"
                        figures={[
                            { ...before, caption: "Before" },
                            { ...after, caption: "After" },
                        ]}
                    />
                </div>
            ))}
        </section>
    );
}

export default BeforeAfter;
