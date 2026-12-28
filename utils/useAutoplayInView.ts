// Plays the looping recordings inside a container by themselves the first time
// each is mostly on screen, unless the visitor prefers reduced motion, and
// pauses them while they're off screen. The usual play/pause control still
// works, and a clip someone paused stays paused.

import { useEffect, type RefObject } from "react";

export function useAutoplayInView(ref: RefObject<HTMLElement | null>) {
    useEffect(() => {
        const videos = ref.current?.querySelectorAll("video") ?? [];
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
    }, [ref]);
}
