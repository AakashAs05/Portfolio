"use client";

import { useRef } from "react";
import { useInView } from "@/hooks/useInView";

const techStack = [
    { name: "Python", icon: "PY" },
    { name: "FastAPI", icon: "FA" },
    { name: "Streamlit", icon: "ST" },
    { name: "Pydantic", icon: "PD" },
    { name: "LangGraph", icon: "LG" },
    { name: "FAISS", icon: "FS" },
    { name: "Docker", icon: "DK" },
    { name: "Gemini", icon: "GM" },
];

export default function About() {
    const ref = useRef<HTMLElement>(null);
    const inView = useInView(ref);

    return (
        <section id="about" ref={ref} className="section-padding relative">
            <div className="bg-orb w-[400px] h-[400px] bg-primary/10 top-0 left-1/2 absolute" />

            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div
                    className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                        }`}
                >
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                        About Me
                    </h2>
                    <p className="text-text-muted max-w-2xl mx-auto">
                        Early-career and curious, with a growing focus on AI applications,
                        full-stack systems, and data-informed product thinking.
                    </p>
                </div>

                <div className="grid lg:grid-cols-5 gap-8">
                    {/* Left: Avatar Card */}
                    <div
                        className={`lg:col-span-2 transition-all duration-700 delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                            }`}
                    >
                        <div className="glass rounded-3xl p-6 text-center h-full flex flex-col items-center justify-center">
                            {/* Avatar */}
                            <div className="relative mb-6">
                                <div className="absolute inset-0 bg-primary/20 rounded-3xl blur-2xl scale-110" />
                                <div className="relative w-56 h-64 sm:w-64 sm:h-72 rounded-3xl overflow-hidden border border-border glow-blue">
                                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#2563eb_0%,#10203b_45%,#091221_100%)]" />
                                    <div className="w-full h-full relative flex items-center justify-center">
                                        <svg
                                            className="w-24 h-24 text-text-dim"
                                            fill="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            <div className="inline-flex items-center gap-2 bg-accent-green/10 border border-accent-green/30 rounded-full px-4 py-1.5 mb-4">
                                <span className="w-2 h-2 bg-accent-green rounded-full animate-pulse" />
                                <span className="text-xs text-accent-green font-medium">
                                    Available for opportunities
                                </span>
                            </div>

                            <h3 className="text-xl font-bold text-white uppercase tracking-wider">
                                Aakash Satheesh
                            </h3>
                            <p className="text-text-muted text-sm mt-2">
                                Master&apos;s Student — DS & AI
                                <br />
                                University of Sydney
                            </p>
                        </div>
                    </div>

                    {/* Right: Content */}
                    <div className="lg:col-span-3 space-y-6">
                        {/* Bio Card */}
                        <div
                            className={`glass rounded-3xl p-6 sm:p-8 transition-all duration-700 delay-300 ${inView
                                    ? "opacity-100 translate-y-0"
                                    : "opacity-0 translate-y-8"
                                }`}
                        >
                            <h3 className="text-xl font-semibold text-white mb-3">
                                Hi! I&apos;m Aakash,
                            </h3>
                            <p className="text-text-muted leading-relaxed mb-4">
                                an early-career technologist who enjoys turning messy problems
                                into structured solutions. My interests sit at the intersection
                                of AI, data, and product-building, especially when the work
                                leads to clearer decisions, better user understanding, or more
                                capable digital tools.
                            </p>
                            <p className="text-text-muted leading-relaxed">
                                I&apos;m currently pursuing a Master&apos;s in Data Science &
                                AI at the University of Sydney after completing my B.Tech in
                                CSE with a specialization in AI & ML. My recent work includes
                                a client-facing financial analysis capstone, a production-style
                                RAG assistant, IEEE-style research papers, and
                                technical program coordination experience.
                            </p>
                        </div>

                        {/* Tech Stack */}
                        <div
                            className={`glass rounded-3xl p-6 sm:p-8 transition-all duration-700 delay-400 ${inView
                                    ? "opacity-100 translate-y-0"
                                    : "opacity-0 translate-y-8"
                                }`}
                        >
                            <h4 className="text-lg font-semibold text-primary-light mb-4">
                                My Tech Stack:
                            </h4>
                            <div className="flex flex-wrap gap-3">
                                {techStack.map((tech) => (
                                    <span
                                        key={tech.name}
                                        className="bg-surface-lighter border border-border/50 rounded-xl px-4 py-2.5 text-sm text-text-muted hover:text-white hover:border-primary/40 transition-all duration-300 cursor-default flex items-center gap-2"
                                    >
                                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-[0.65rem] font-bold text-primary-light">
                                            {tech.icon}
                                        </span>
                                        {tech.name}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Education Quick */}
                        <div
                            className={`glass rounded-3xl p-6 sm:p-8 transition-all duration-700 delay-500 ${inView
                                    ? "opacity-100 translate-y-0"
                                    : "opacity-0 translate-y-8"
                                }`}
                        >
                            <h4 className="text-lg font-semibold text-primary-light mb-4">
                                Current Focus
                            </h4>
                            <div className="space-y-3">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <p className="text-white font-medium text-sm">
                                            Master&apos;s in Data Science & AI
                                        </p>
                                        <p className="text-text-muted text-xs">
                                            The University of Sydney
                                        </p>
                                    </div>
                                    <span className="text-text-dim text-xs">2024 — 2026</span>
                                </div>
                                <div className="border-t border-border/30" />
                                <div className="flex justify-between items-start">
                                    <div>
                                        <p className="text-white font-medium text-sm">
                                            AI applications, research, and full-stack builds
                                        </p>
                                        <p className="text-text-muted text-xs">
                                            Building practical experience through capstone work,
                                            RAG systems, and publications
                                        </p>
                                    </div>
                                    <span className="text-text-dim text-xs">Now</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
