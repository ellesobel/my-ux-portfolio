// Everything the Coding page and its feature pages show. Same shape as the
// design projects so both pages share one card; the extra fields drive the
// feature page that stands in for a case study. Images are fillers for now.

import type { ReactNode } from "react";
import type { CaseFigure, CaseSection, DesignProject } from "./designProjects";

const BROWSER_FILLER = "/images/placeholders/browser.svg";

// A big screenshot beside its explanation on a project's detail page.
export type Highlight = {
    name: string;
    body: ReactNode;
    image: string;
    alt: string;
    width: number;
    height: number;
};

// A written-up project page. Only projects with one get the card's arrow
// and a page at /coding/<slug>.
export type CodingDetail = {
    // Headline numbers, shown in a strip under the header.
    stats: { value: string; label: string }[];
    hero: CaseFigure;
    highlights: Highlight[];
    sections: CaseSection[];
};

export type CodingProject = DesignProject & {
    stack: string[];
    // How the pieces fit together, in plain words.
    howItWorks: string[];
    challenge: { problem: string; solution: string };
    // Where code meets UX: responsiveness, accessibility, states, etc.
    uxDetails: string[];
    next: string[];
    detail?: CodingDetail;
};

const RAT = "/images/ratpack";

const RAT_SKETCHES = [
    { src: `${RAT}/process/sketch_a.jpg`, alt: "Sketch A: charts of citywide numbers with a Manhattan map overlay", width: 1600, height: 1200 },
    { src: `${RAT}/process/sketch_b.jpg`, alt: "Sketch B: a dot-per-rat neighborhood map with a timeline", width: 1600, height: 1200 },
    { src: `${RAT}/process/sketch_c.jpg`, alt: "Sketch C: an NYC heat map with selectable layers", width: 1600, height: 1200 },
    { src: `${RAT}/process/sketch_d.jpg`, alt: "Sketch D: sized failure dots, complaint circles and a subway-stop zoom", width: 1600, height: 1200 },
    { src: `${RAT}/process/sketch_final.jpg`, alt: "Final sketch: a pixel map of NYC linked to an income vs. failure-rate scatter plot by brushing", width: 1600, height: 1200 },
];

export const codingProjects: CodingProject[] = [
    {
        slug: "plant-log",
        title: "Plant Log",
        summary: (
            <>
                A plant journal built with React and the <em>Perenual</em> API. Search
                for a plant, add it to your garden with the date you got it and your
                own notes, and flip its card to learn about it. When a plant dies, it
                moves to the graveyard.
            </>
        ),
        media: "browser",
        image: BROWSER_FILLER,
        video: "/images/plant/plant_demo.mp4",
        features: [
            {
                name: "Live Search.",
                blurb: "Look up any plant through the Perenual API and add it in one click.",
                image: BROWSER_FILLER,
            },
            {
                name: "Flip Cards.",
                blurb: "Each plant flips to show care facts, with a Learn More view for the full description.",
                image: BROWSER_FILLER,
            },
            {
                name: "The Graveyard.",
                blurb: "Plants that die move to the graveyard, so you can always remember them.",
                image: BROWSER_FILLER,
            },
        ],
        links: [
            { label: "Live Site", href: "https://wustl-cse204a-sp2025-1.github.io/final-project-ellesobel/" },
        ],
        stack: ["React", "JavaScript", "Perenual API", "CSS"],
        howItWorks: [
            "Filler: how a search request reaches the Perenual API and comes back as cards.",
            "Filler: where the garden is stored and how adding, editing, and moving a plant update it.",
        ],
        challenge: {
            problem: "Filler: the trickiest part of building this.",
            solution: "Filler: how I solved it, and what I'd do the same way next time.",
        },
        uxDetails: [
            "Responsive for every screen wider than 375px.",
            "Filler: loading, empty, and error states for search.",
        ],
        next: ["Filler: what I'd add or change next."],
    },
    {
        slug: "rat-pack",
        title: "Who Lives with the Rats?",
        meta: "Interactive data visualization · D3.js · Team of 2 · WashU, Fall 2026",
        summary: (
            <>
                An interactive map and chart of rat inspections across all 2,325 New
                York City census tracts. We expected income to explain where rats
                are. The data showed <em>renting</em> matters more.
            </>
        ),
        media: "browser",
        image: `${RAT}/explore.jpg`,
        features: [
            {
                name: "Linked Views.",
                blurb: "Select tracts on the map or chart and they light up in both.",
                image: `${RAT}/brush.jpg`,
            },
            {
                name: "Guided Story.",
                blurb: "Three steps walk you through the findings.",
                image: `${RAT}/guided.jpg`,
            },
            {
                name: "Pin & Compare.",
                blurb: "Pin a tract and follow it across measures.",
                image: `${RAT}/pin.jpg`,
            },
        ],
        links: [
            { label: "Live Site", href: "https://csex57.github.io/rat-pack/" },
            { label: "Process Book", href: "https://csex57.github.io/rat-pack/processbook.html" },
            { label: "GitHub", href: "https://github.com/csex57/rat-pack" },
        ],
        stack: ["D3.js", "JavaScript", "HTML & CSS", "Python", "NYC Open Data", "Census API"],
        howItWorks: [],
        challenge: { problem: "", solution: "" },
        uxDetails: [],
        next: [],
        detail: {
            stats: [
                { value: "2,325", label: "census tracts" },
                { value: "610K", label: "inspections analyzed" },
                { value: "6", label: "datasets joined" },
                { value: "4", label: "usability tests" },
            ],
            hero: {
                src: `${RAT}/explore.jpg`,
                alt: "The linked tile map of NYC census tracts and the income vs. rat failure scatter plot",
                width: 2034,
                height: 1290,
            },
            highlights: [
                {
                    name: "Brushing and linking",
                    body: "Drag across either view and the same tracts light up in both.",
                    image: `${RAT}/brush.jpg`,
                    alt: "A brushed box on the scatter plot highlights the matching tracts on the map",
                    width: 2034,
                    height: 1290,
                },
                {
                    name: "A guided story",
                    body: "Three steps set up the views for each finding, so new users know where to start.",
                    image: `${RAT}/guided.jpg`,
                    alt: "The guided-view stepper on step 2, Renting, with its finding and the map recolored",
                    width: 2064,
                    height: 1290,
                },
                {
                    name: "Pin and compare",
                    body: "Pin a tract, switch measures, and a trail shows where it moved.",
                    image: `${RAT}/pin.jpg`,
                    alt: "A pinned tract with its trail from the old position and a detail card under the chart",
                    width: 2034,
                    height: 1290,
                },
            ],
            sections: [
                {
                    heading: "The Question",
                    third: true,
                    body: <p className="case-pull">Who is most affected by NYC&#39;s rats, and does the city&#39;s attention follow the need?</p>,
                },
                {
                    heading: "My Role",
                    third: true,
                    body: (
                        <ul>
                            <li>Built the interactive map and chart in D3, responsive at every screen size.</li>
                            <li>Organized the story&#39;s flow and edited the copy.</li>
                            <li>Turned usability findings into fixes.</li>
                            <li>Made the animated rats.</li>
                        </ul>
                    ),
                },
                {
                    heading: "The Finding",
                    third: true,
                    body: (
                        <p>
                            <strong>Renting beats income.</strong> Heavily rented tracts fail
                            26% of rat inspections, vs. 5% for mostly owned ones.
                        </p>
                    ),
                },
                {
                    heading: "How We Built It",
                    body: (
                        <p>
                            Paper sketches, then data analysis that shaped the design, then a
                            color key we tuned to stay readable for colorblind users.
                        </p>
                    ),
                    figures: [
                        { ...RAT_SKETCHES[0], caption: "Design sketches", set: RAT_SKETCHES },
                        { src: `${RAT}/process/reliability-map.png`, alt: "Map of tracts colored by whether they have enough inspections to rate, zones outlined", width: 1800, height: 1782, caption: "Data analysis" },
                        { src: `${RAT}/process/palette-cvd.png`, alt: "The first and final color scales under normal vision, deuteranopia and protanopia", width: 1800, height: 832, caption: "Colorblind-safe palette" },
                        { src: `${RAT}/mobile.jpg`, alt: "The tile map and its controls on a phone-width screen", width: 780, height: 1688, caption: "Phone layout" },
                    ],
                },
                {
                    heading: "Usability Testing",
                    body: (
                        <ul className="finding-pairs">
                            <li>
                                <span className="finding-tag">Terms</span>
                                <p>Testers didn&#39;t know what an &ldquo;inspection failure&rdquo; was.</p>
                                <p className="finding-rec"><span>&rarr;</span> Plain-language definitions beside the controls.</p>
                            </li>
                            <li>
                                <span className="finding-tag">Controls</span>
                                <p>Most missed the dropdown and couldn&#39;t brush until shown.</p>
                                <p className="finding-rec"><span>&rarr;</span> &ldquo;Try this&rdquo; prompts and visible hints.</p>
                            </li>
                            <li>
                                <span className="finding-tag">Takeaway</span>
                                <p>One tester drew the opposite conclusion.</p>
                                <p className="finding-rec"><span>&rarr;</span> Lead with the finding before the interactive.</p>
                            </li>
                        </ul>
                    ),
                },
            ],
        },
    },
    {
        slug: "image-gallery",
        title: "Flower Image Gallery",
        summary: (
            <>
                An interactive gallery of flower facts, built from scratch with HTML,
                CSS, and JavaScript. Click any flower to open it in a modal. The layout
                adapts from a wide desktop grid down to a phone.
            </>
        ),
        media: "browser",
        image: BROWSER_FILLER,
        video: "/images/flowers/gallery_web_demo.mp4",
        features: [
            {
                name: "Modal View.",
                blurb: "Click any flower to open it large with its facts.",
                image: BROWSER_FILLER,
            },
            {
                name: "Responsive Grid.",
                blurb: "Reflows from desktop to phone for every screen wider than 375px.",
                image: BROWSER_FILLER,
            },
        ],
        links: [
            { label: "Live Site", href: "https://wustl-cse204a-sp2025-1.github.io/image-gallery-ellesobel/" },
        ],
        stack: ["HTML", "CSS", "JavaScript"],
        howItWorks: [
            "Filler: how the gallery is built from data and how the modal opens and closes.",
        ],
        challenge: {
            problem: "Filler: the trickiest part of building this.",
            solution: "Filler: how I solved it.",
        },
        uxDetails: [
            "Responsive for every screen wider than 375px.",
            "Filler: keyboard and focus handling for the modal.",
        ],
        next: ["Filler: what I'd add or change next."],
    },
];
