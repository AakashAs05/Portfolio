"use client";

import Image from "next/image";
import Reveal from "./Reveal";

type Project = {
    index: string;
    title: string;
    category: string;
    year: string;
    description: string;
    highlights: string[];
    tools: string[];
    metric: string;
    link: string;
    linkLabel: string;
    imageSrc: string;
    imageAlt: string;
};

const projects: Project[] = [
    {
        index: "01",
        title: "Safeguard AI Market Analysis Platform",
        category: "University Capstone · Client Work",
        year: "2025",
        description:
            "A full-stack financial market analysis platform built for a real client. A FastAPI backend and JavaScript frontend ingest OHLCV data, detect candlestick, classical, and harmonic chart patterns, generate weighted multi-horizon analysis, and surface AI-guided market explanations through an interactive dashboard.",
        highlights: [
            "Pattern engine across candlestick, classical & harmonic formations",
            "Weighted multi-horizon scoring for signal confidence",
            "Explainable AI commentary layered onto every detection",
        ],
        tools: ["FastAPI", "Python", "JavaScript", "HTML/CSS", "Pydantic", "Market Data APIs"],
        metric: "End-to-end pattern detection with explainable market insight",
        link: "https://github.com/AakashAs05",
        linkLabel: "View source",
        imageSrc: "/safeguard-ai-platform.jpeg",
        imageAlt: "Safeguard AI market analysis platform dashboard preview",
    },
    {
        index: "02",
        title: "Production-Style RAG Assistant",
        category: "AI Engineering",
        year: "2025",
        description:
            "A retrieval-augmented generation assistant built to production patterns rather than notebook demos. A multi-step LangGraph workflow handles document ingestion, embedding generation, document-scoped retrieval, reranking, query rewriting, groundedness checks, and streaming responses.",
        highlights: [
            "Document-scoped retrieval with reranking and query rewriting",
            "Groundedness checks before any answer is streamed back",
            "Containerised FastAPI + Streamlit delivery path",
        ],
        tools: ["FastAPI", "Streamlit", "Pydantic", "LangGraph", "FAISS", "Docker", "Gemini", "RAG"],
        metric: "Document-grounded Q&A with streaming and retrieval orchestration",
        link: "https://github.com/AakashAs05/Production-Style-RAG-Assistant",
        linkLabel: "View source",
        imageSrc: "/RAG_Assistant.jpeg",
        imageAlt: "Production-style RAG assistant project dashboard preview",
    },
];

export default function Projects() {
    return (
        <section id="projects" className="sect relative">
            <div className="wrap">
                <Reveal>
                    <div className="flex flex-col gap-5 border-t border-ink pt-6 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <span className="index-tag text-faint">03 / SELECTED WORK</span>
                            <h2 className="display mt-5 text-[2.4rem] sm:text-[3.2rem]">
                                Two builds, shipped{" "}
                                <span className="serif-accent">end to end</span>.
                            </h2>
                        </div>
                        <p className="max-w-sm text-sm leading-relaxed text-muted">
                            A small but deliberate set of projects that show how I approach
                            data, systems, and problem-solving.
                        </p>
                    </div>
                </Reveal>

                <div className="mt-16 space-y-24 lg:space-y-32">
                    {projects.map((project, i) => (
                        <Reveal key={project.title} delay={60}>
                            <article
                                className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                                    }`}
                            >
                                {/* Visual */}
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group relative block"
                                >
                                    <span className="absolute -bottom-3 -right-3 hidden h-full w-full rounded-[1.5rem] bg-accent transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1 sm:block" />
                                    <span className="relative block overflow-hidden rounded-[1.5rem] border border-ink bg-card">
                                        <span className="flex items-center gap-1.5 border-b border-line bg-paper px-4 py-3">
                                            <span className="h-2.5 w-2.5 rounded-full border border-line bg-card" />
                                            <span className="h-2.5 w-2.5 rounded-full border border-line bg-card" />
                                            <span className="h-2.5 w-2.5 rounded-full border border-line bg-card" />
                                            <span className="mono-label ml-3 truncate text-[0.65rem] text-faint">
                                                {project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
                                            </span>
                                        </span>
                                        <span className="relative block aspect-[16/10] overflow-hidden">
                                            <Image
                                                src={project.imageSrc}
                                                alt={project.imageAlt}
                                                fill
                                                sizes="(max-width: 1024px) 92vw, 34rem"
                                                className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                                            />
                                        </span>
                                    </span>
                                </a>

                                {/* Copy */}
                                <div>
                                    <div className="flex items-center gap-4">
                                        <span className="text-[2.75rem] font-semibold leading-none tracking-[-0.05em] text-line">
                                            {project.index}
                                        </span>
                                        <div className="h-px flex-1 bg-line" />
                                        <span className="mono-label text-[0.68rem] text-faint">
                                            {project.year}
                                        </span>
                                    </div>

                                    <p className="eyebrow mt-6 text-accent">{project.category}</p>
                                    <h3 className="mt-3 text-[1.75rem] font-semibold leading-[1.15] tracking-[-0.035em] sm:text-[2.1rem]">
                                        {project.title}
                                    </h3>
                                    <p className="mt-5 leading-relaxed text-muted">
                                        {project.description}
                                    </p>

                                    <ul className="mt-7 space-y-3 border-t border-line pt-6">
                                        {project.highlights.map((highlight) => (
                                            <li key={highlight} className="flex items-start gap-3">
                                                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                                                <span className="text-sm leading-relaxed text-muted">
                                                    {highlight}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="mt-7 rounded-2xl border border-line bg-wash/60 px-5 py-4">
                                        <p className="mono-label text-[0.64rem] uppercase tracking-[0.2em] text-accent">
                                            Outcome
                                        </p>
                                        <p className="mt-1.5 text-sm font-medium">{project.metric}</p>
                                    </div>

                                    <div className="mt-7 flex flex-wrap gap-2">
                                        {project.tools.map((tool) => (
                                            <span key={tool} className="chip">
                                                {tool}
                                            </span>
                                        ))}
                                    </div>

                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="link-arrow mt-8"
                                    >
                                        {project.linkLabel}
                                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H9m8 0v8" />
                                        </svg>
                                    </a>
                                </div>
                            </article>
                        </Reveal>
                    ))}
                </div>

                <Reveal delay={80}>
                    <div className="mt-20 flex flex-col items-start justify-between gap-6 rounded-[1.75rem] border border-line bg-card p-8 sm:flex-row sm:items-center sm:p-10">
                        <div>
                            <h3 className="text-xl font-semibold">
                                More experiments live on GitHub.
                            </h3>
                            <p className="mt-2 text-sm text-muted">
                                Smaller builds, coursework, and works in progress.
                            </p>
                        </div>
                        <a
                            href="https://github.com/AakashAs05"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-solid"
                        >
                            Browse the repositories
                            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H9m8 0v8" />
                            </svg>
                        </a>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
