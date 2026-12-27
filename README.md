# Eliana Sobel's Portfolio

My UX and coding portfolio: UI & design case studies, usability research, coding projects, and art. Built with Next.js, React, and TypeScript.

## What's inside

| Page | What it shows |
| --- | --- |
| `/` | Who I am and what I do |
| `/design` | Design projects and usability research, each with a case study |
| `/coding` | Coding projects, led by *Who Lives with the Rats?*, a D3 map of NYC rat inspections |
| `/other` | An art gallery wall |

## Running it locally

You'll need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

Other commands: `npm run build` for a production build, `npm start` to serve that build, and `npm run lint` to check the code.

## Where things live

- `pages/`: the routes. `design/[slug].tsx` and `coding/[slug].tsx` are the case-study templates.
- `data/`: project text, links, and media. Most content edits happen here.
- `components/`: project cards, galleries, header, and footer.
- `styles/App.css`: all the styling.
- `public/images/`: screenshots, demo videos, and artwork, in a folder per project.
- `utils/`: video play/pause controls and loading placeholders.

## Adding a project

1. Put its media in `public/images/<project>/`. Each demo `.mp4` needs a still with the same name as a `.jpg`, used as its poster.
2. Add an entry to `data/designProjects.tsx` or `data/codingProjects.tsx`. Projects appear in the order they're listed.
3. For a case study, fill in `caseStudy` (design) or `detail` (coding). Coding projects without a `detail` show as a card only.
