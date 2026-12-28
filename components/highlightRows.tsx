// The Feature Highlights on a coding detail page: one big screenshot or short
// recording per row beside its explanation, alternating sides. Each opens large
// in the same modal as the process images, where arrows, the arrow keys, or a
// sideways swipe step through the others. A screenshot opens on a click; a
// click on a recording plays or pauses it, so it has a View larger button.

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type TouchEvent } from "react";
import type { Highlight } from "../data/codingProjects";
import { useAutoplayInView } from "../utils/useAutoplayInView";
import DemoMedia from "./demoMedia";
import ModalArrows, { ModalClose } from "./modalArrows";

// How far a finger must travel sideways, more than it moves up or down, to
// count as a swipe rather than a tap (as in ProcessGallery).
const SWIPE_PX = 40;

function HighlightRows({ highlights }: { highlights: Highlight[] }) {
    // Index of the screenshot open in the modal, or null when it's closed.
    const [index, setIndex] = useState<number | null>(null);
    const active = index === null ? null : highlights[index];
    // Which way the last step went, so the next screenshot slides in from that side.
    const [direction, setDirection] = useState<"next" | "prev" | null>(null);
    const listRef = useRef<HTMLElement>(null);
    useAutoplayInView(listRef);
    // Recordings the modal interrupted.
    const resume = useRef<HTMLVideoElement[]>([]);
    const close = useCallback(() => {
        setIndex(null);
        setDirection(null);
        resume.current.forEach((video) => video.play().catch(() => {}));
        resume.current = [];
    }, []);
    const step = useCallback(
        (by: number) => {
            setDirection(by > 0 ? "next" : "prev");
            setIndex((i) => (i === null ? i : (i + by + highlights.length) % highlights.length));
        },
        [highlights.length],
    );

    const open = (i: number) => {
        // The recordings behind the modal stop until it closes; it plays its own copy.
        const videos = Array.from(listRef.current?.querySelectorAll("video") ?? []);
        resume.current = videos.filter((video) => !video.paused);
        resume.current.forEach((video) => video.pause());
        setDirection(null);
        setIndex(i);
    };

    const touchStart = useRef<{ x: number; y: number } | null>(null);
    const onTouchStart = (event: TouchEvent) => {
        const t = event.touches[0];
        touchStart.current = { x: t.clientX, y: t.clientY };
    };
    const onTouchEnd = (event: TouchEvent) => {
        const start = touchStart.current;
        touchStart.current = null;
        if (!start || highlights.length < 2) return;
        const t = event.changedTouches[0];
        const dx = t.clientX - start.x;
        const dy = t.clientY - start.y;
        if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
    };

    // While open: Escape closes it, the arrow keys step, the page stays put.
    useEffect(() => {
        if (!active) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") close();
            if (event.key === "ArrowLeft") step(-1);
            if (event.key === "ArrowRight") step(1);
        };
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        document.addEventListener("keydown", onKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener("keydown", onKeyDown);
        };
    }, [active, close, step]);

    return (
        <>
            <section className="feature-list" ref={listRef}>
                {highlights.map((h, i) => (
                    <figure key={h.name} className={`feature-row${i % 2 === 1 ? " flipped" : ""}`}>
                        {h.video ? (
                            <DemoMedia frame="wide" image={h.image} video={h.video} alt={h.alt} />
                        ) : (
                            <button
                                type="button"
                                className="highlight-zoom"
                                onClick={() => open(i)}
                                aria-label={`View ${h.name} larger`}
                            >
                                <Image
                                    className="wide-img"
                                    src={h.image}
                                    alt={h.alt}
                                    width={h.width}
                                    height={h.height}
                                    sizes="(max-width: 850px) 100vw, 620px"
                                />
                            </button>
                        )}
                        <figcaption>
                            <h3>{h.name}</h3>
                            <p>{h.body}</p>
                            {h.video && (
                                <button
                                    type="button"
                                    className="highlight-larger"
                                    onClick={() => open(i)}
                                    aria-label={`View ${h.name} larger`}
                                >
                                    View larger
                                </button>
                            )}
                        </figcaption>
                    </figure>
                ))}
            </section>

            {/* The backdrop and caption close it; the image itself doesn't. */}
            {active && (
                <div
                    className="art-modal feature-modal"
                    role="dialog"
                    aria-modal="true"
                    aria-label={active.name}
                    onClick={close}
                    onTouchStart={onTouchStart}
                    onTouchEnd={onTouchEnd}
                >
                    <figure
                        key={active.image}
                        className={`art-modal-inner${direction ? ` slide-${direction}` : ""}`}
                    >
                        <div className="modal-stage">
                            {active.video ? (
                                <video
                                    className="process-modal-img modal-media"
                                    src={active.video}
                                    poster={active.image}
                                    aria-label={active.alt}
                                    width={active.width}
                                    height={active.height}
                                    style={{ "--ar": active.width / active.height, "--w": active.width } as CSSProperties}
                                    onClick={(event) => event.stopPropagation()}
                                    autoPlay={!window.matchMedia("(prefers-reduced-motion: reduce)").matches}
                                    controls
                                    loop
                                    muted
                                    playsInline
                                />
                            ) : (
                                <Image
                                    className="process-modal-img modal-media"
                                    src={active.image}
                                    alt={active.alt}
                                    width={active.width}
                                    height={active.height}
                                    sizes="(max-width: 650px) 100vw, 1100px"
                                    style={{ "--ar": active.width / active.height, "--w": active.width } as CSSProperties}
                                    onClick={(event) => event.stopPropagation()}
                                />
                            )}
                            {highlights.length > 1 && <ModalArrows onStep={step} noun={active.video ? "video" : "screenshot"} />}
                        </div>
                        <figcaption className="art-modal-caption">
                            <h3>{active.name}</h3>
                            <h4>{active.body}</h4>
                        </figcaption>
                    </figure>
                    <ModalClose onClose={close} />
                </div>
            )}
        </>
    );
}

export default HighlightRows;
