"use client";

import { useRef } from "react";
import { useInView } from "@/hooks/useInView";

const education = [
    {
        degree: "Master of Computer",
        specialization: "Specialization in Data Science & Artificial Intelligence",
        institution: "The University of Sydney",
        location: "Sydney, Australia",
        period: "July 2024 — July 2026",
        description: "Current postgraduate program",
        icon: "🎓",
        current: true,
    },
    {
        degree: "B.Tech in Computer Science & Engineering",
        specialization: "Artificial Intelligence & Machine Learning",
        institution: "SRM University",
        location: "Chennai, India",
        period: "September 2020 — June 2024",
        description: "CGPA: 9.3 / 10.0 • Major in Computer Science & Engineering",
        icon: "📚",
        current: false,
    },
];

const research = {
    title: "IEEE Research Publications",
    count: "5 Academic Research Papers",
    description:
        "Completed 5 academic research papers following IEEE standards across AI, machine learning, and data-driven systems.",
};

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
        title: "AgroInsight: Empowering Sustainable Agriculture through Machine Learning-Driven Crop Recommendation and Leaf Disease Prediction",
        theme: "AgriTech ML",
        href: "https://ieeexplore.ieee.org/document/10368628",
    },
];

const paperHighlights = [
    "AI and ML applications",
    "Problem-driven research design",
    "IEEE-indexed publication work",
    "Healthcare, education, voice, emotion, and agriculture",
    "Technical writing and model-driven experimentation",
];

const publicationLink =
    "https://www.linkedin.com/in/aakashsatheesh/details/publications/";

export default function Education() {
    const ref = useRef<HTMLElement>(null);
    const inView = useInView(ref);

    return (
        <section id="education" ref={ref} className="section-padding relative">
            <div className="bg-orb w-[350px] h-[350px] bg-blue-600/10 bottom-20 left-10 absolute" />

            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div
                    className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                        }`}
                >
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                        Education & Research
                    </h2>
                    <p className="text-text-muted max-w-2xl mx-auto">
                        Academic work that shaped my foundation in AI, data-driven systems,
                        and applied problem-solving.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto space-y-8">
                    {/* Education Timeline */}
                    {education.map((item, i) => (
                        <div
                            key={item.degree}
                            className={`glass rounded-3xl p-8 card-hover relative overflow-hidden transition-all duration-700 ${inView
                                    ? "opacity-100 translate-y-0"
                                    : "opacity-0 translate-y-8"
                                }`}
                            style={{ transitionDelay: `${200 + i * 150}ms` }}
                        >
                            {item.current && (
                                <div className="absolute top-6 right-6">
                                    <span className="inline-flex items-center gap-1.5 bg-accent-green/10 border border-accent-green/30 text-accent-green text-xs px-3 py-1 rounded-full">
                                        <span className="w-1.5 h-1.5 bg-accent-green rounded-full animate-pulse" />
                                        Current
                                    </span>
                                </div>
                            )}

                            <div className="flex items-start gap-4">
                                <div className="w-14 h-14 rounded-2xl bg-primary/15 border border-primary/25 flex items-center justify-center shrink-0 text-2xl">
                                    {item.icon}
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-lg font-bold text-white mb-1">
                                        {item.degree}
                                    </h3>
                                    <p className="text-primary-light text-sm font-medium mb-2">
                                        {item.specialization}
                                    </p>
                                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-3">
                                        <span className="text-text-muted text-sm">
                                            {item.institution}
                                        </span>
                                        <span className="text-text-dim text-xs">
                                            {item.location}
                                        </span>
                                        <span className="text-text-dim text-xs">{item.period}</span>
                                    </div>
                                    <p className="text-text-muted text-sm">{item.description}</p>
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* Research Showcase */}
                    <div
                        className={`relative overflow-hidden rounded-[2rem] border border-primary/20 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.18),transparent_35%),linear-gradient(135deg,rgba(9,18,33,0.98),rgba(9,17,31,0.98))] p-8 sm:p-10 transition-all duration-700 delay-500 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                            }`}
                    >
                        <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_center,rgba(96,165,250,0.1),transparent_60%)]" />
                        <div className="relative">
                            <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
                                <div>
                                    <span className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-primary-light">
                                        Publication Showcase
                                    </span>
                                    <h3 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl">
                                        Five IEEE papers across real-world AI problem spaces.
                                    </h3>
                                    <p className="mt-5 max-w-xl text-base leading-8 text-text-muted">
                                        {research.description} These papers reflect my interest
                                        in building machine learning systems that are practical,
                                        socially relevant, and grounded in clear technical
                                        problem-solving.
                                    </p>

                                    <div className="mt-6 flex flex-wrap gap-3">
                                        {paperHighlights.map((highlight) => (
                                            <span
                                                key={highlight}
                                                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80"
                                            >
                                                {highlight}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="mt-8 grid gap-4 sm:grid-cols-2">
                                        <div className="rounded-[1.5rem] border border-cyan-500/20 bg-cyan-500/8 p-5">
                                            <p className="text-4xl font-bold text-white">5</p>
                                            <p className="mt-2 text-sm uppercase tracking-[0.25em] text-cyan-100/80">
                                                IEEE Papers
                                            </p>
                                        </div>
                                        <div className="rounded-[1.5rem] border border-indigo-500/20 bg-indigo-500/8 p-5">
                                            <p className="text-4xl font-bold text-white">5</p>
                                            <p className="mt-2 text-sm uppercase tracking-[0.25em] text-indigo-100/80">
                                                Applied AI Domains
                                            </p>
                                        </div>
                                    </div>

                                    <a
                                        href={publicationLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-8 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-5 py-3 text-sm font-medium text-primary-light transition-all duration-300 hover:border-primary/45 hover:bg-primary/15 hover:text-white"
                                    >
                                        View All Publication References
                                        <svg
                                            className="w-4 h-4 transition-transform group-hover:translate-x-1"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M17 8l4 4m0 0l-4 4m4-4H3"
                                            />
                                        </svg>
                                    </a>
                                </div>

                                <div className="grid gap-4">
                                    {papers.map((paper, i) => (
                                        <a
                                            key={paper.title}
                                            href={paper.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`group publication-card publication-card-${(i % 5) + 1} relative overflow-hidden rounded-[1.5rem] border border-border/50 bg-[linear-gradient(135deg,rgba(13,24,43,0.98),rgba(9,17,31,0.98))] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-primary/35 hover:shadow-[0_0_30px_rgba(59,130,246,0.12)]`}
                                        >
                                            <div className="absolute inset-y-0 left-0 w-1 bg-[linear-gradient(180deg,#60a5fa,transparent)] opacity-80" />
                                            <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-primary/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                                            <div className="relative flex items-start gap-4">
                                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-sm font-bold text-primary-light">
                                                    0{i + 1}
                                                </div>
                                                <div className="min-w-0 flex-1">
                                                    <div className="mb-2 flex items-center gap-3">
                                                        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-text-muted">
                                                            {paper.theme}
                                                        </span>
                                                    </div>
                                                    <h4 className="text-base font-semibold leading-7 text-white transition-colors duration-300 group-hover:text-primary-light">
                                                        {paper.title}
                                                    </h4>
                                                    <div className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary-light">
                                                        Read on IEEE Xplore
                                                        <svg
                                                            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            viewBox="0 0 24 24"
                                                        >
                                                            <path
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                strokeWidth={2}
                                                                d="M17 8l4 4m0 0l-4 4m4-4H3"
                                                            />
                                                        </svg>
                                                    </div>
                                                </div>
                                            </div>
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
