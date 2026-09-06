"use client";

import Reveal from "./Reveal";

const skillCategories = [
    {
        k: "A",
        title: "Languages",
        note: "Fluent day-to-day",
        skills: ["Python", "Java", "SQL", "JavaScript", "HTML5", "CSS3"],
    },
    {
        k: "B",
        title: "Frameworks & Libraries",
        note: "Building blocks",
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
        k: "C",
        title: "AI & Dev Tooling",
        note: "Ship and operate",
        skills: ["FAISS", "Docker", "Git", "GitHub", "MySQL", "AWS", "Vercel"],
    },
    {
        k: "D",
        title: "Spoken Languages",
        note: "Five, comfortably",
        skills: ["English", "Tamil", "Hindi", "Kannada", "Telugu"],
    },
];

export default function Skills() {
    return (
        <section id="skills" className="sect relative bg-void text-chalk">
            <div className="wrap">
                <Reveal>
                    <div className="flex flex-col gap-5 border-t border-chalk/90 pt-6 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <span className="index-tag text-chalk-muted">04 / CAPABILITIES</span>
                            <h2 className="display mt-5 text-[2.4rem] text-chalk sm:text-[3.2rem]">
                                The working{" "}
                                <span className="serif-accent">toolkit</span>.
                            </h2>
                        </div>
                        <p className="max-w-sm text-sm leading-relaxed text-chalk-muted">
                            Technical foundations built through coursework, capstone delivery,
                            research, and hands-on tooling.
                        </p>
                    </div>
                </Reveal>

                <div className="mt-14 border-t border-line-dark">
                    {skillCategories.map((cat, i) => (
                        <Reveal key={cat.title} delay={i * 70}>
                            <div className="group grid gap-6 border-b border-line-dark py-8 transition-colors duration-500 hover:bg-void-soft lg:grid-cols-[auto_0.9fr_1.6fr] lg:items-baseline lg:gap-10 lg:px-4">
                                <span className="mono-label text-[0.7rem] text-accent">
                                    {cat.k}
                                </span>

                                <div>
                                    <h3 className="text-lg font-medium text-chalk">
                                        {cat.title}
                                    </h3>
                                    <p className="mono-label mt-1.5 text-[0.66rem] uppercase tracking-[0.18em] text-chalk-muted">
                                        {cat.note}
                                    </p>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    {cat.skills.map((skill) => (
                                        <span key={skill} className="chip chip-dark">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>

                <Reveal delay={120}>
                    <div className="mt-12 grid gap-6 sm:grid-cols-3">
                        {[
                            { v: "End-to-end", l: "From data ingestion to deployed interface" },
                            { v: "Typed & tested", l: "Pydantic contracts over loose dictionaries" },
                            { v: "Explainable", l: "Model output a human can actually audit" },
                        ].map((item) => (
                            <div
                                key={item.v}
                                className="rounded-2xl border border-line-dark p-6 transition-colors duration-400 hover:border-accent"
                            >
                                <p className="text-lg font-medium text-chalk">{item.v}</p>
                                <p className="mt-2 text-sm leading-relaxed text-chalk-muted">
                                    {item.l}
                                </p>
                            </div>
                        ))}
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
