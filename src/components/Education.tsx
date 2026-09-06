"use client";

import Reveal from "./Reveal";

const education = [
    {
        degree: "Master of Computer Science",
        specialization: "Specialization in Data Science & Artificial Intelligence",
        institution: "The University of Sydney",
        location: "Sydney, Australia",
        period: "Jul 2024 to Jul 2026",
        description: "Completed July 2026",
        badge: "Graduated",
    },
    {
        degree: "B.Tech, Computer Science & Engineering",
        specialization: "Artificial Intelligence & Machine Learning",
        institution: "SRM University",
        location: "Chennai, India",
        period: "Sep 2020 to Jun 2024",
        description: "CGPA 9.3 / 10.0 · Major in Computer Science & Engineering",
        badge: "",
    },
];

const papers = [
    {
        title: "Enhancing Dyslexia Awareness: A ML Model for Early Identification and Support",
        theme: "Accessible AI",
        href: "https://ieeexplore.ieee.org/document/10550200",
    },
    {
        title: "GradExplore: A Holistic Approach to Assisting Higher Studies in Overseas Universities",
        theme: "EdTech Intelligence",
        href: "https://ieeexplore.ieee.org/document/10560459",
    },
    {
        title: "Enhanced AI Voice Assistance using Machine Learning and NLP",
        theme: "Voice AI",
        href: "https://ieeexplore.ieee.org/document/10396893",
    },
    {
        title: "EmoTune: Deep Emotion Detection and Music Recommendation System using MobileNetV3",
        theme: "Emotion AI",
        href: "https://ieeexplore.ieee.org/document/10369456",
    },
    {
        title: "AgroInsight: Sustainable Agriculture through ML-Driven Crop Recommendation and Leaf Disease Prediction",
        theme: "AgriTech ML",
        href: "https://ieeexplore.ieee.org/document/10368628",
    },
];

const researchThemes = [
    "AI & ML applications",
    "Problem-driven research design",
    "IEEE-indexed publication work",
    "Healthcare · education · voice · emotion · agriculture",
    "Technical writing & model-driven experimentation",
];

const publicationLink =
    "https://www.linkedin.com/in/aakashsatheesh/details/publications/";

export default function Education() {
    return (
        <section id="education" className="sect relative">
            <div className="wrap">
                <Reveal>
                    <div className="flex flex-col gap-5 border-t border-ink pt-6 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <span className="index-tag text-faint">05 / EDUCATION & RESEARCH</span>
                            <h2 className="display mt-5 text-[2.4rem] sm:text-[3.2rem]">
                                Five IEEE papers across{" "}
                                <span className="serif-accent">real</span> problem spaces.
                            </h2>
                        </div>
                        <p className="max-w-sm text-sm leading-relaxed text-muted">
                            Academic work that shaped my foundation in AI, data-driven systems,
                            and applied problem-solving.
                        </p>
                    </div>
                </Reveal>

                {/* Education timeline */}
                <div className="mt-14 border-t border-line">
                    {education.map((item, i) => (
                        <Reveal key={item.degree} delay={i * 80}>
                            <div className="group grid gap-4 border-b border-line py-8 lg:grid-cols-[0.28fr_1fr] lg:gap-12">
                                <div className="flex items-start justify-between gap-4 lg:block">
                                    <p className="mono-label text-[0.72rem] text-faint">
                                        {item.period}
                                    </p>
                                    {item.badge && (
                                        <span className="mt-0 inline-flex items-center gap-2 lg:mt-3">
                                            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                                            <span className="eyebrow text-accent">{item.badge}</span>
                                        </span>
                                    )}
                                </div>

                                <div>
                                    <h3 className="text-xl font-semibold transition-colors duration-300 group-hover:text-accent sm:text-2xl">
                                        {item.degree}
                                    </h3>
                                    <p className="mt-1.5 text-sm font-medium text-muted">
                                        {item.specialization}
                                    </p>
                                    <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
                                        <span className="text-sm font-medium">{item.institution}</span>
                                        <span className="h-1 w-1 rounded-full bg-line" />
                                        <span className="mono-label text-[0.7rem] text-faint">
                                            {item.location}
                                        </span>
                                    </div>
                                    <p className="mt-3 text-sm text-muted">{item.description}</p>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>

                {/* Research */}
                <div className="mt-20 grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
                    <Reveal>
                        <div className="lg:sticky lg:top-28">
                            <span className="eyebrow text-accent">Publication showcase</span>
                            <p className="mt-5 text-[1.2rem] leading-[1.6] tracking-[-0.015em]">
                                Five academic papers written to IEEE standards, reflecting an
                                interest in machine learning systems that are practical,
                                socially relevant, and grounded in clear technical
                                problem-solving.
                            </p>

                            <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
                                <div className="bg-card p-6">
                                    <p className="text-4xl font-semibold tracking-[-0.05em]">05</p>
                                    <p className="mono-label mt-2 text-[0.64rem] uppercase tracking-[0.18em] text-faint">
                                        IEEE Papers
                                    </p>
                                </div>
                                <div className="bg-card p-6">
                                    <p className="text-4xl font-semibold tracking-[-0.05em] text-accent">
                                        05
                                    </p>
                                    <p className="mono-label mt-2 text-[0.64rem] uppercase tracking-[0.18em] text-faint">
                                        Applied Domains
                                    </p>
                                </div>
                            </div>

                            <div className="mt-6 flex flex-wrap gap-2">
                                {researchThemes.map((theme) => (
                                    <span key={theme} className="chip">
                                        {theme}
                                    </span>
                                ))}
                            </div>

                            <a
                                href={publicationLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="link-arrow mt-8"
                            >
                                View all publication references
                                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H9m8 0v8" />
                                </svg>
                            </a>
                        </div>
                    </Reveal>

                    <div className="border-t border-line">
                        {papers.map((paper, i) => (
                            <Reveal key={paper.title} delay={i * 60}>
                                <a
                                    href={paper.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group relative block overflow-hidden border-b border-line py-7"
                                >
                                    <span className="absolute inset-0 -translate-x-full bg-wash transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0" />
                                    <span className="relative grid gap-3 px-1 sm:grid-cols-[auto_1fr] sm:gap-6">
                                        <span className="mono-label pt-1 text-[0.72rem] text-accent">
                                            0{i + 1}
                                        </span>
                                        <span className="block">
                                            <span className="eyebrow text-faint">{paper.theme}</span>
                                            <span className="mt-2.5 block text-base font-medium leading-[1.45] transition-colors duration-300 group-hover:text-accent sm:text-[1.0625rem]">
                                                {paper.title}
                                            </span>
                                            <span className="mono-label mt-3 inline-flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.16em] text-faint transition-colors duration-300 group-hover:text-accent">
                                                Read on IEEE Xplore
                                                <svg className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H9m8 0v8" />
                                                </svg>
                                            </span>
                                        </span>
                                    </span>
                                </a>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
