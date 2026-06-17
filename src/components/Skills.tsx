"use client";

import { useRef } from "react";
import { useInView } from "@/hooks/useInView";

const skillCategories = [
    {
        title: "Programming Languages",
        icon: "💻",
        skills: ["Java", "Python", "HTML5", "CSS3", "JavaScript", "SQL"],
    },
    {
        title: "Frameworks & Libraries",
        icon: "🛠️",
        skills: [
            "FastAPI",
            "Pydantic",
            "Streamlit",
            "LangChain",
            "LangGraph",
            "NumPy",
            "Pandas",
            "Matplotlib",
        ],
    },
    {
        title: "AI / Dev Tools",
        icon: "☁️",
        skills: ["FAISS", "Docker", "Git", "GitHub", "MySQL", "AWS", "Vercel"],
    },
    {
        title: "Languages",
        icon: "🌏",
        skills: ["English", "Tamil", "Hindi", "Kannada", "Telugu"],
    },
];

export default function Skills() {
    const ref = useRef<HTMLElement>(null);
    const inView = useInView(ref);

    return (
        <section id="skills" ref={ref} className="section-padding relative">
            <div className="bg-orb w-[400px] h-[400px] bg-primary/10 top-0 right-0 absolute" />

            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div
                    className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                        }`}
                >
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                        Skills & Expertise
                    </h2>
                    <p className="text-text-muted max-w-2xl mx-auto">
                        Technical foundations I&apos;m building through coursework, projects,
                        research, and applied tools.
                    </p>
                </div>

                {/* Skills Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6 max-w-4xl mx-auto">
                    {skillCategories.map((cat, i) => (
                        <div
                            key={cat.title}
                            className={`glass rounded-3xl p-6 card-hover transition-all duration-700 ${inView
                                    ? "opacity-100 translate-y-0"
                                    : "opacity-0 translate-y-8"
                                }`}
                            style={{ transitionDelay: `${200 + i * 100}ms` }}
                        >
                            <div className="flex items-center gap-3 mb-5">
                                <span className="text-2xl">{cat.icon}</span>
                                <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
                                    {cat.title}
                                </h3>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {cat.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="bg-surface-lighter border border-border/40 text-text-muted text-xs px-3 py-1.5 rounded-lg hover:text-white hover:border-primary/40 transition-all duration-300"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
