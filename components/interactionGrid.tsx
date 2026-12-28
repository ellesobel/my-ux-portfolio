// Short looping recordings of single interactions, in a grid. They play while
// on screen (utils/useAutoplayInView.ts).

import { useRef } from "react";
import type { Interaction } from "../data/codingProjects";
import { useAutoplayInView } from "../utils/useAutoplayInView";
import DemoMedia from "./demoMedia";

function InteractionGrid({ interactions }: { interactions: Interaction[] }) {
    const gridRef = useRef<HTMLUListElement>(null);

    useAutoplayInView(gridRef);

    return (
        <ul className="interaction-grid" ref={gridRef}>
            {interactions.map(({ name, body, video }) => (
                <li key={name}>
                    <DemoMedia
                        frame="wide"
                        image={video.replace(/\.mp4$/, ".jpg")}
                        video={video}
                        alt={`${name}: ${body}`}
                    />
                    <h3>{name}</h3>
                    <p>{body}</p>
                </li>
            ))}
        </ul>
    );
}

export default InteractionGrid;
