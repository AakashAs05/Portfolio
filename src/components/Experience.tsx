"use client";

import { useRef } from "react";
import { useInView } from "@/hooks/useInView";

const contributions = [
    "Collaborated with the team to provide students with practical, project-based experience through a virtual internship program",
    "Coordinated student onboarding, mentor allocation, and task progression to support structured learning throughout the internship cycle",
    "Conducted seminars on Blockchain, AI/ML, and Data Analytics to broaden student technical exposure",
    "Introduced a milestone-based reward initiative to improve participation, completion, and engagement within the program",
];

export default function Experience() {
    const ref = useRef<HTMLElement>(null);
    const inView = useInView(ref);

    return (
        <section id="experience" ref={ref} className="section-padding relative">
            <div className="bg-orb w-[350px] h-[350px] bg-blue-600/10 bottom-0 right-0 absolute" />

            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div
                    className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                        }`}
                >
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                        Experience
                    </h2>
                    <p className="text-text-muted max-w-2xl mx-auto">
                        Experience that reflects strong fundamentals in operations, structured
                        systems, communication, and automation.
                    </p>
                </div>

                {/* Experience Card */}
                <div
                    className={`glass rounded-3xl p-8 sm:p-10 card-hover max-w-4xl mx-auto transition-all duration-700 delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                        }`}
                >
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <div className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center">
                                    <span className="text-primary font-bold text-lg">S</span>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white">ShadowFox</h3>
                                    <p className="text-primary-light text-sm font-medium">
                                        Student Program Operations & Technical Enablement
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <span className="bg-surface-lighter border border-border/50 text-text-muted text-xs px-3 py-1 rounded-full">
                                Remote
                            </span>
                            <span className="bg-surface-lighter border border-border/50 text-text-muted text-xs px-3 py-1 rounded-full">
                                Nov 2023 — Present
                            </span>
                        </div>
                    </div>

                    {/* Role */}
                    <div className="mb-6">
                        <span className="text-xs text-text-dim uppercase tracking-wider font-medium">
                            Role
                        </span>
                        <p className="text-white font-medium mt-1">
                            Program Coordinator
                        </p>
                    </div>

                    {/* Description */}
                    <p className="text-text-muted leading-relaxed mb-6">
                        At ShadowFox, I supported a virtual internship program by helping
                        coordinate student onboarding, mentor alignment, communication, and
                        learning flow across project-based cohorts. The role strengthened my
                        skills in program operations, technical communication, student
                        support, and presenting emerging topics such as AI/ML, Blockchain,
                        and Data Analytics in a structured learning environment.
                    </p>

                    {/* Key Contributions */}
                    <div className="mb-6">
                        <h4 className="text-sm font-semibold text-primary-light uppercase tracking-wider mb-4">
                            Key Contributions
                        </h4>
                        <ul className="space-y-3">
                            {contributions.map((item, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <span className="mt-1.5 w-1.5 h-1.5 bg-primary rounded-full shrink-0" />
                                    <span className="text-text-muted text-sm leading-relaxed">
                                        {item}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Tools */}
                    <div>
                        <h4 className="text-sm font-semibold text-primary-light uppercase tracking-wider mb-3">
                            Tools & Technologies
                        </h4>
                        <div className="flex flex-wrap gap-2">
                            {[
                                "Program Coordination",
                                "Student Support",
                                "Technical Seminars",
                                "Virtual Internship Operations",
                            ].map((tool) => (
                                <span
                                    key={tool}
                                    className="bg-primary/10 border border-primary/20 text-primary-light text-xs px-3 py-1.5 rounded-lg"
                                >
                                    {tool}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
