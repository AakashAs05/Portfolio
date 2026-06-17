"use client";

import Image from "next/image";
import { useRef } from "react";
import { useInView } from "@/hooks/useInView";

type Project = {
    title: string;
    category: string;
    description: string;
    tools: string[];
    metric: string;
    link: string;
    imageSrc?: string;
    imageAlt?: string;
};

const projects: Project[] = [
    {
        title: "Safeguard AI Market Analysis Platform",
        category: "University Capstone Project",
        description:
            "Built a full-stack financial market analysis platform for a client as part of my university capstone project. Developed a FastAPI backend and JavaScript frontend that ingest OHLCV data, detect candlestick, classical, and harmonic chart patterns, generate weighted multi-horizon analysis, and provide AI-guided market explanations through an interactive dashboard.",
        tools: [
            "FastAPI",
            "Python",
            "JavaScript",
            "HTML/CSS",
            "Pydantic",
            "Market Data APIs",
        ],
        metric: "End-to-end pattern detection and explainable market insights",
        link: "https://github.com/AakashAs05",
        imageSrc: "/safeguard-ai-platform.jpeg",
        imageAlt: "Safeguard AI market analysis platform dashboard preview",
    },
    {
        title: "Production-Style RAG Assistant",
        category: "AI Engineering Project",
        description:
            "Built a production-style Retrieval-Augmented Generation assistant using FastAPI, Streamlit, Pydantic, LangGraph, FAISS, Docker, and Gemini models. Designed a multi-step workflow for document ingestion, embedding generation, document-scoped retrieval, reranking, query rewriting, groundedness checks, and streaming responses for document-grounded question answering.",
        tools: [
            "FastAPI",
            "Streamlit",
            "Pydantic",
            "LangGraph",
            "FAISS",
            "Docker",
            "Gemini",
            "RAG",
            "Semantic Retrieval",
        ],
        metric: "Production-style document-grounded Q&A with streaming and retrieval orchestration",
        link: "https://github.com/AakashAs05/Production-Style-RAG-Assistant",
        imageSrc: "/RAG_Assistant.jpeg",
        imageAlt: "Production-style RAG assistant project dashboard preview",
    },
];

export default function Projects() {
    const ref = useRef<HTMLElement>(null);
    const inView = useInView(ref);

    return (
        <section id="projects" ref={ref} className="section-padding relative">
            <div className="bg-orb w-[400px] h-[400px] bg-primary/10 top-1/3 -left-20 absolute" />

            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div
                    className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                        }`}
                >
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                        Recent Projects
                    </h2>
                    <p className="text-text-muted max-w-2xl mx-auto">
                        A small but meaningful set of projects that show how I approach data,
                        systems, and problem-solving.
                    </p>
                </div>

                {/* Project Cards */}
                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {projects.map((project, i) => (
                        <div
                            key={project.title}
                            className={`glass rounded-3xl overflow-hidden card-hover group transition-all duration-700 ${inView
                                    ? "opacity-100 translate-y-0"
                                    : "opacity-0 translate-y-8"
                                }`}
                            style={{ transitionDelay: `${200 + i * 150}ms` }}
                        >
                            {/* Project Preview Area */}
                            <div className="relative h-48 bg-gradient-to-br from-surface-light via-surface-lighter to-primary/10 flex items-center justify-center overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-t from-surface/80 to-transparent" />
                                {project.imageSrc ? (
                                    <div className="absolute inset-0">
                                        <Image
                                            src={project.imageSrc}
                                            alt={project.imageAlt ?? project.title}
                                            fill
                                            className="object-cover object-center opacity-90 transition-transform duration-300 group-hover:scale-[1.03]"
                                        />
                                        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,10,20,0.12)_0%,rgba(5,10,20,0.2)_45%,rgba(5,10,20,0.72)_100%)]" />
                                    </div>
                                ) : (
                                    <>
                                        <div className="absolute top-4 left-4 right-4 space-y-2 opacity-30">
                                            <div className="h-2 w-16 bg-text-dim/30 rounded-full" />
                                            <div className="flex gap-2">
                                                <div className="h-1 w-24 bg-text-dim/20 rounded-full" />
                                                <div className="h-1 w-16 bg-text-dim/20 rounded-full" />
                                            </div>
                                        </div>
                                        <div className="relative z-10 text-center px-6">
                                            <div className="w-16 h-16 mx-auto mb-3 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                                <svg
                                                    className="w-8 h-8 text-primary"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={1.5}
                                                        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                                                    />
                                                </svg>
                                            </div>
                                        </div>
                                    </>
                                )}
                            </div>

                            {/* Content */}
                            <div className="p-6 sm:p-8">
                                <span className="inline-block bg-primary/10 border border-primary/20 text-primary-light text-xs px-3 py-1 rounded-lg mb-3">
                                    {project.category}
                                </span>
                                <h3 className="text-lg font-bold leading-snug text-white mb-3 group-hover:text-primary-light transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-text-muted text-sm leading-relaxed mb-4">
                                    {project.description}
                                </p>

                                {/* Metric */}
                                <div className="bg-surface-lighter border border-border/30 rounded-xl px-4 py-2.5 mb-4 inline-block">
                                    <span className="text-xs text-text-muted">Impact: </span>
                                    <span className="text-sm text-accent-green font-medium">
                                        {project.metric}
                                    </span>
                                </div>

                                {/* Tools */}
                                <div className="flex flex-wrap gap-2 mb-5">
                                    {project.tools.map((tool) => (
                                        <span
                                            key={tool}
                                            className="bg-surface-lighter text-text-dim text-xs px-2.5 py-1 rounded-md"
                                        >
                                            {tool}
                                        </span>
                                    ))}
                                </div>

                                {/* Link */}
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-primary-light text-sm font-medium hover:text-primary transition-colors group/link"
                                >
                                    View Source Code
                                    <svg
                                        className="w-4 h-4 group-hover/link:translate-x-1 transition-transform"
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
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
