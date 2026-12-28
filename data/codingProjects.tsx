// Everything the Coding page and its feature pages show. Same shape as the
// design projects so both pages share one card; the extra fields drive the
// feature page that stands in for a case study.

import type { ReactNode } from "react";
import type { CaseFigure, CaseSection, DesignProject } from "./designProjects";

// A big screenshot beside its explanation on a project's detail page, or a
// short looping recording, whose still is then the image.
export type Highlight = {
    name: string;
    body: ReactNode;
    image: string;
    video?: string;
    alt: string;
    width: number;
    height: number;
};

// One screen of a redesign, before and after.
export type Comparison = {
    name: string;
    body: ReactNode;
    before: Omit<CaseFigure, "caption" | "set" | "sameScale">;
    after: Omit<CaseFigure, "caption" | "set" | "sameScale">;
};

// A short looping recording of one interaction. Its still sits beside it with
// the same name, as a .jpg.
export type Interaction = { name: string; body: string; video: string };

// A written-up project page. Only projects with one get the card's arrow
// and a page at /coding/<slug>.
export type CodingDetail = {
    // Headline numbers, shown in a strip under the header.
    stats?: { value: string; label: string }[];
    hero: CaseFigure;
    // A recording to show in place of the hero image.
    heroVideo?: string;
    comparisons?: Comparison[];
    interactions?: Interaction[];
    highlights?: Highlight[];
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
const PLANT = "/images/plant";

const RAT_SKETCHES = [
    { src: `${RAT}/process/sketch_a.jpg`, alt: "Sketch A: charts of citywide numbers with a Manhattan map overlay", width: 1600, height: 1200 },
    { src: `${RAT}/process/sketch_b.jpg`, alt: "Sketch B: a dot-per-rat neighborhood map with a timeline", width: 1600, height: 1200 },
    { src: `${RAT}/process/sketch_c.jpg`, alt: "Sketch C: an NYC heat map with selectable layers", width: 1600, height: 1200 },
    { src: `${RAT}/process/sketch_d.jpg`, alt: "Sketch D: sized failure dots, complaint circles and a subway-stop zoom", width: 1600, height: 1200 },
    { src: `${RAT}/process/sketch_final.jpg`, alt: "Final sketch: a pixel map of NYC linked to an income vs. failure-rate scatter plot by brushing", width: 1600, height: 1200 },
];

export const codingProjects: CodingProject[] = [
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
        video: `${RAT}/demos/brush.mp4`,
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
                    name: "A guided story",
                    body: "Three steps set up the views for each finding, so new users know where to start.",
                    image: `${RAT}/demos/guided.jpg`,
                    video: `${RAT}/demos/guided.mp4`,
                    alt: "Stepping through the guided view from Income to Renting to Rat mitigation zones as the map recolors and the dots move",
                    width: 1680,
                    height: 1260,
                },
                {
                    name: "Brushing and linking",
                    body: "Drag across either view and the same tracts light up in both.",
                    image: `${RAT}/demos/brush.jpg`,
                    video: `${RAT}/demos/brush.mp4`,
                    alt: "A box dragged on the chart lights up tracts on the map, then a box on the map lights up dots on the chart",
                    width: 1680,
                    height: 1058,
                },
                {
                    name: "Pin and compare",
                    body: "Pin a tract, switch measures, and a trail shows where it moved. This one fails 92% of its inspections, but few residents call 311.",
                    image: `${RAT}/demos/pin.jpg`,
                    video: `${RAT}/demos/pin.mp4`,
                    alt: "A tract in East Williamsburg is pinned on the chart, and a trail follows it down when the measure switches to 311 complaints",
                    width: 1680,
                    height: 1058,
                },
                {
                    name: "A color key that filters",
                    body: "Click a color to see only those tracts, then outline the zones where the city inspects every block.",
                    image: `${RAT}/demos/filter.jpg`,
                    video: `${RAT}/demos/filter.mp4`,
                    alt: "Clicking red in the color key leaves only low-income, high-failure tracts, then the rat mitigation zones are outlined",
                    width: 1680,
                    height: 1058,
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
        slug: "plant-log",
        title: "Plant Log",
        meta: "Web app and redesign · React · Class project, Spring 2025 · Redesigned December 2026",
        summary: (
            <>
                A plant journal built with React. Search for a plant, add it to your
                garden, flip its card to see what it needs, and bury it in the graveyard
                if it doesn&#39;t make it. I came back to redesign it as
                a <em>scrapbook</em>, with a photo diary and watering reminders.
            </>
        ),
        media: "browser",
        image: `${PLANT}/after/garden.jpg`,
        video: `${PLANT}/demos/tour.mp4`,
        features: [
            {
                name: "Photo Diary.",
                blurb: "Write about a plant, add photos, and see how far it has grown.",
                image: `${PLANT}/after/plant.jpg`,
            },
            {
                name: "Watering Tape.",
                blurb: "Thirsty plants move to the front with a strip of tape. Click it once they're watered.",
                image: `${PLANT}/after/garden.jpg`,
            },
            {
                name: "Flip Cards.",
                blurb: "Your notes and the plant's care needs are on the back of its photo.",
                image: `${PLANT}/after/card.jpg`,
            },
        ],
        links: [
            { label: "Live Site", href: "https://ellesobel.github.io/plant-log/" },
            { label: "GitHub", href: "https://github.com/ellesobel/plant-log" },
        ],
        stack: ["React", "JavaScript", "Framer Motion", "CSS", "Perenual API", "iNaturalist API"],
        howItWorks: [],
        challenge: { problem: "", solution: "" },
        uxDetails: [],
        next: [],
        detail: {
            hero: {
                src: `${PLANT}/after/garden.jpg`,
                alt: "A run through Plant Log: watering a plant, adding a new one, flipping a card, a plant's page and the diary",
                width: 1920,
                height: 1200,
            },
            heroVideo: `${PLANT}/demos/tour.mp4`,
            comparisons: [
                {
                    name: "The garden",
                    body: "Names used to cover the photos, and nothing told you which plant needed you. Now each card is an instant photo with its name and date underneath, and plants that need water come first.",
                    before: { src: `${PLANT}/before/garden.jpg`, alt: "The old garden: photo cards with names over the pictures, off to the left of the page", width: 1920, height: 1200 },
                    after: { src: `${PLANT}/after/garden.jpg`, alt: "The new garden: centered instant photos, two with a strip of tape that says Water today", width: 1920, height: 1200 },
                },
                {
                    name: "The back of a card",
                    body: "The old back had one note and two heavy buttons. The new one adds your latest diary entry on a taped slip and shows water, sun and care as icons you can read at a glance.",
                    before: { src: `${PLANT}/before/card.jpg`, alt: "The old card back: a date, a note, Learn More and Add to Graveyard", width: 1280, height: 960 },
                    after: { src: `${PLANT}/after/card.jpg`, alt: "The new card back: a pinned note, a handwritten diary slip, icon ratings and small icon buttons", width: 1280, height: 960 },
                },
                {
                    name: "Finding a plant",
                    body: "Searching for a lily used to bring up five results with the same name. Now each result also shows its scientific name, and the whole photo is the button.",
                    before: { src: `${PLANT}/before/search.jpg`, alt: "Old search results: five cards named Lily Of The Nile, each with a Select button", width: 1920, height: 1200 },
                    after: { src: `${PLANT}/after/search.jpg`, alt: "New search results: instant photos with common and scientific names under a kraft paper tag search bar", width: 1920, height: 1200 },
                },
                {
                    name: "A plant's page",
                    body: "This page only had facts about the species. Now it's about your plant too, with your note and its next watering at the top and its diary below.",
                    before: { src: `${PLANT}/before/plant.jpg`, alt: "The old plant page: a photo, a paragraph and a short list of facts in small type", width: 1920, height: 1200 },
                    after: { src: `${PLANT}/after/plant.jpg`, alt: "The new plant page: a pinned note, a watering reminder, the description and icon ratings", width: 1920, height: 1200 },
                },
            ],
            interactions: [
                { name: "Flip a card", body: "The photo turns over to show your notes and its care needs.", video: `${PLANT}/demos/flip.mp4` },
                { name: "Water a plant", body: "Click the tape. It says Watered, comes off, and the card goes back to its place.", video: `${PLANT}/demos/water.mp4` },
                { name: "Search as you type", body: "Suggestions fill in on the tag, and picking one shows its photos.", video: `${PLANT}/demos/search.mp4` },
                { name: "Undo a goodbye", body: "A buried plant holds its spot for a few seconds, in case it was a slip.", video: `${PLANT}/demos/undo.mp4` },
                { name: "Write in the diary", body: "Pick a plant, write a line, and the note lands on the wall.", video: `${PLANT}/demos/entry.mp4` },
                { name: "Then and now", body: "A plant's first photo is taped over its latest. Open either one to read that day.", video: `${PLANT}/demos/thennow.mp4` },
            ],
            sections: [
                {
                    heading: "The Goal",
                    third: true,
                    body: <p className="case-pull">Turn a place to list plants into one worth coming back to.</p>,
                },
                {
                    heading: "One Look",
                    third: true,
                    body: (
                        <p>
                            Everything is something you&#39;d find in a scrapbook: instant photos,
                            tape, kraft tags, handwriting. The colors, corners, shadows and type
                            sizes all come from one shared file, so new pieces match.
                        </p>
                    ),
                },
                {
                    heading: "The Constraint",
                    third: true,
                    body: (
                        <p>
                            The plant database allows <strong>100 free requests a day</strong>. Searches
                            and care facts are saved in the browser and reused, and iNaturalist fills
                            in when a photo is missing.
                        </p>
                    ),
                },
            ],
        },
    },
];
