// Short looping recordings of single interactions, in a grid. Each one starts
// by itself the first time it's mostly on screen, unless the visitor prefers
// reduced motion, and pauses while it's off screen. The usual play/pause
// control still works, and a clip someone paused stays paused.

import { useEffect, useRef } from "react";
import type { Interaction } from "../data/codingProjects";
import DemoMedia from "./demoMedia";

function InteractionGrid({ interactions }: { interactions: Interaction[] }) {
    const gridRef = useRef<HTMLUListElement>(null);

    useEffect(() => {
        const videos = gridRef.current?.querySelectorAll("video") ?? [];
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        // Clips to play when they're next on screen: all of them at first, then
        // only those that were still playing when they left it.
        const waiting = new Set<Element>(videos);
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(({ target, isIntersecting }) => {
                    const video = target as HTMLVideoElement;
                    if (isIntersecting && waiting.delete(video)) {
                        // Refused in some power-saving modes; the button still plays it.
                        video.play().catch(() => {});
                    } else if (!isIntersecting && !video.paused) {
                        waiting.add(video);
                        video.pause();
                    }
                });
            },
            { threshold: 0.6 },
        );
        videos.forEach((video) => observer.observe(video));
        return () => observer.disconnect();
    }, []);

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
