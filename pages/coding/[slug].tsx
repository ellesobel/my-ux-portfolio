// Detail page for a coding project with a written-up `detail`: headline
// numbers, the site itself, its features one per row, then the process in
// the same section cards as the design case studies.

import Image from "next/image";
import Link from "next/link";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import type { GetStaticPaths, GetStaticProps } from "next";
import { codingProjects } from "../../data/codingProjects";
import HighlightRows from "../../components/highlightRows";
import ProcessGallery from "../../components/processGallery";

type Props = { slug: string };

export const getStaticPaths: GetStaticPaths = () => ({
    paths: codingProjects.filter((p) => p.detail).map((p) => ({ params: { slug: p.slug } })),
    fallback: false,
});

// Only the slug crosses into props — the summaries are JSX, which can't be
// serialized, so the page looks the project up itself.
export const getStaticProps: GetStaticProps<Props> = ({ params }) => ({
    props: { slug: String(params?.slug) },
});

function CodingDetailPage({ slug }: Props) {
    const project = codingProjects.find((p) => p.slug === slug)!;
    const { title, meta, summary, links, stack } = project;
    const { stats, hero, highlights, sections } = project.detail!;

    return (
        <div className="page design-page coding-page case-study coding-detail">
            <header className="case-study-header">
                <Link href="/coding" className="case-back">
                    &larr; All coding projects
                </Link>
                <h2 className="page-title">{title}</h2>
                {meta && <p className="case-meta">{meta}</p>}
                <p className="case-summary case-study-lede">{summary}</p>
                {links && (
                    <div className="case-study-links">
                        {links.map((link) => (
                            <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                                {link.label} <OpenInNewIcon />
                            </a>
                        ))}
                    </div>
                )}
            </header>

            <ul className="stack-chips" aria-label="Built with">
                {stack.map((tool) => <li key={tool}>{tool}</li>)}
            </ul>

            <div className="case-study-hero">
                <Image
                    src={hero.src}
                    alt={hero.alt}
                    width={hero.width}
                    height={hero.height}
                    sizes="(max-width: 1100px) 100vw, 1100px"
                    priority
                />
            </div>

            <dl className="stat-strip">
                {stats.map((stat) => (
                    <div key={stat.label} className="stat">
                        <dt>{stat.label}</dt>
                        <dd>{stat.value}</dd>
                    </div>
                ))}
            </dl>

            <h2 className="case-section-title">Feature Highlights</h2>
            <HighlightRows highlights={highlights} />

            <h2 className="case-section-title">Process</h2>
            <section className="case-study-sections">
                {sections.map(({ heading, body, figures, layout, third }) => (
                    <div
                        key={heading}
                        className={`case-study-section${figures ? " has-figures" : ""}${third ? " third" : ""}`}
                    >
                        <h3>{heading}</h3>
                        {body}
                        {figures && <ProcessGallery figures={figures} layout={layout} />}
                    </div>
                ))}
            </section>
        </div>
    );
}

export default CodingDetailPage;
