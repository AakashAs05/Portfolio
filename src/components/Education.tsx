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
    link: "https://www.linkedin.com/in/aakashsatheesh/details/publications/",
};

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

                    {/* Research Card */}
                    <div
                        className={`glass rounded-3xl p-8 card-hover transition-all duration-700 delay-500 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                            }`}
                    >
                        <div className="flex items-start gap-4">
                            <div className="w-14 h-14 rounded-2xl bg-primary/15 border border-primary/25 flex items-center justify-center shrink-0 text-2xl">
                                📄
                            </div>
                            <div className="flex-1">
                                <h3 className="text-lg font-bold text-white mb-1">
                                    {research.title}
                                </h3>
                                <p className="text-primary-light text-sm font-medium mb-2">
                                    {research.count}
                                </p>
                                <p className="text-text-muted text-sm mb-4">
                                    {research.description}
                                </p>
                                <a
                                    href={research.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-primary-light text-sm font-medium hover:text-primary transition-colors group"
                                >
                                    View Publications
                                    <svg
                                        className="w-4 h-4 group-hover:translate-x-1 transition-transform"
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
                    </div>
                </div>
            </div>
        </section>
    );
}
