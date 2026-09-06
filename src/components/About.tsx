"use client";

import Image from "next/image";
import Reveal from "./Reveal";

const focusAreas = [
    {
        k: "01",
        title: "Applied AI systems",
        body: "Retrieval pipelines, agentic workflows, and document intelligence built to production patterns, not notebooks.",
    },
    {
        k: "02",
        title: "Full-stack delivery",
        body: "FastAPI services, typed contracts with Pydantic, and interfaces that make model output legible to real users.",
    },
    {
        k: "03",
        title: "Research & communication",
        body: "Five IEEE-indexed papers and 20+ technical sessions: the habit of explaining hard things clearly.",
    },
];

const stack = [
    "Python", "FastAPI", "Streamlit", "Pydantic",
    "LangGraph", "FAISS", "Docker", "Gemini",
];

export default function About() {
    return (
        <section id="about" className="sect relative">
            <div className="wrap">
                {/* Section head */}
                <Reveal>
                    <div className="flex flex-col gap-5 border-t border-ink pt-6 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <span className="index-tag text-faint">01 / ABOUT</span>
                            <h2 className="display mt-5 max-w-2xl text-[2.4rem] sm:text-[3.2rem]">
                                Turning messy problems into{" "}
                                <span className="serif-accent">structured</span> systems.
                            </h2>
                        </div>
                        <p className="max-w-sm text-sm leading-relaxed text-muted">
                            Early-career and deliberately curious, with a growing focus on AI
                            applications, full-stack engineering, and data-informed product
                            thinking.
                        </p>
                    </div>
                </Reveal>

                <div className="mt-14 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
                    {/* Portrait card */}
                    <Reveal delay={80}>
                        <div className="lg:sticky lg:top-28">
                            <div className="overflow-hidden rounded-[1.75rem] border border-line bg-card">
                                <div className="relative aspect-[4/5] overflow-hidden">
                                    <Image
                                        src="/Aakash_S-Img.png"
                                        alt="Portrait of Aakash Satheesh"
                                        fill
                                        sizes="(max-width: 1024px) 90vw, 24rem"
                                        className="object-cover object-top object-[56%_top] scale-[1.04] grayscale contrast-[1.04] transition-all duration-700 hover:grayscale-0"
                                    />
                                </div>
                                <div className="border-t border-line p-6">
                                    <div className="flex items-center gap-2">
                                        <span className="dot-live" />
                                        <span className="eyebrow text-accent">
                                            Available for opportunities
                                        </span>
                                    </div>
                                    <h3 className="mt-4 text-lg font-semibold">Aakash Satheesh</h3>
                                    <p className="mt-1 text-sm leading-relaxed text-muted">
                                        Master of Computer Science, Data Science &amp; AI
                                        <br />
                                        The University of Sydney
                                    </p>
                                    <dl className="mt-6 space-y-3 border-t border-line-soft pt-5">
                                        <div className="flex items-baseline justify-between gap-4">
                                            <dt className="mono-label text-[0.68rem] uppercase tracking-[0.16em] text-faint">
                                                Based in
                                            </dt>
                                            <dd className="text-sm">Sydney, Australia</dd>
                                        </div>
                                        <div className="flex items-baseline justify-between gap-4">
                                            <dt className="mono-label text-[0.68rem] uppercase tracking-[0.16em] text-faint">
                                                Focus
                                            </dt>
                                            <dd className="text-sm">AI · Data · Automation</dd>
                                        </div>
                                        <div className="flex items-baseline justify-between gap-4">
                                            <dt className="mono-label text-[0.68rem] uppercase tracking-[0.16em] text-faint">
                                                Graduated
                                            </dt>
                                            <dd className="text-sm">July 2026</dd>
                                        </div>
                                    </dl>
                                </div>
                            </div>
                        </div>
                    </Reveal>

                    {/* Narrative */}
                    <div>
                        <Reveal delay={120}>
                            <p className="text-[1.35rem] leading-[1.55] tracking-[-0.015em] sm:text-[1.6rem]">
                                I&apos;m an early-career technologist who enjoys turning messy
                                problems into structured solutions, especially when the work
                                leads to{" "}
                                <span className="serif-accent">clearer decisions</span>, better
                                user understanding, or more capable digital tools.
                            </p>
                            <p className="mt-6 max-w-2xl leading-relaxed text-muted">
                                I completed my Master&apos;s in Data Science &amp; AI at the
                                University of Sydney in July 2026, after a B.Tech in CSE with a
                                specialization in AI &amp; ML. My recent work includes a
                                client-facing financial analysis capstone, a production-style RAG
                                assistant, five IEEE-style research papers, and technical program
                                coordination experience.
                            </p>
                        </Reveal>

                        {/* Focus list */}
                        <div className="mt-12 border-t border-line">
                            {focusAreas.map((item, i) => (
                                <Reveal key={item.k} delay={80 + i * 70}>
                                    <div className="group grid gap-2 border-b border-line py-6 sm:grid-cols-[auto_1fr] sm:gap-8">
                                        <span className="mono-label pt-1 text-[0.7rem] text-accent">
                                            {item.k}
                                        </span>
                                        <div>
                                            <h4 className="text-base font-semibold transition-colors duration-300 group-hover:text-accent">
                                                {item.title}
                                            </h4>
                                            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                                                {item.body}
                                            </p>
                                        </div>
                                    </div>
                                </Reveal>
                            ))}
                        </div>

                        {/* Stack */}
                        <Reveal delay={120}>
                            <div className="mt-10">
                                <p className="mono-label text-[0.68rem] uppercase tracking-[0.2em] text-faint">
                                    Core toolkit
                                </p>
                                <div className="mt-4 flex flex-wrap gap-2">
                                    {stack.map((tech) => (
                                        <span key={tech} className="chip">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    );
}
