"use client";

import { useRef } from "react";
import { useInView } from "@/hooks/useInView";

const certifications = [
    {
        title: "Technical Webinars Across Academic Levels",
        issuer: "Co-Curricular Contribution",
        icon: "🎤",
        color: "from-blue-500/20 to-cyan-500/20",
        borderColor: "border-blue-500/30",
    },
    {
        title: "Intro to Machine Learning",
        issuer: "Kaggle",
        icon: "🧠",
        color: "from-green-500/20 to-emerald-500/20",
        borderColor: "border-green-500/30",
    },
    {
        title: "Intro to SQL",
        issuer: "Kaggle",
        icon: "🗄️",
        color: "from-cyan-500/20 to-blue-500/20",
        borderColor: "border-cyan-500/30",
    },
    {
        title: "Advanced SQL",
        issuer: "Kaggle",
        icon: "⚙️",
        color: "from-indigo-500/20 to-violet-500/20",
        borderColor: "border-indigo-500/30",
    },
];

export default function Certifications() {
    const ref = useRef<HTMLElement>(null);
    const inView = useInView(ref);

    return (
        <section
            id="certifications"
            ref={ref}
            className="section-padding relative"
        >
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div
                    className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                        }`}
                >
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                        Achievements & Certifications
                    </h2>
                    <p className="text-text-muted max-w-2xl mx-auto">
                        Learning milestones and co-curricular contributions that complement
                        my academic and project work.
                    </p>
                </div>

                {/* Certifications Grid */}
                <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto">
                    {certifications.map((cert, i) => (
                        <div
                            key={cert.title}
                            className={`glass rounded-3xl p-6 card-hover relative overflow-hidden transition-all duration-700 ${inView
                                    ? "opacity-100 translate-y-0"
                                    : "opacity-0 translate-y-8"
                                }`}
                            style={{ transitionDelay: `${200 + i * 100}ms` }}
                        >
                            {/* Gradient background accent */}
                            <div
                                className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${cert.color} rounded-full blur-3xl opacity-40`}
                            />

                            <div className="relative flex items-start gap-4">
                                <div
                                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${cert.color} border ${cert.borderColor} flex items-center justify-center shrink-0 text-xl`}
                                >
                                    {cert.icon}
                                </div>
                                <div>
                                    <h3 className="text-base font-bold text-white mb-1">
                                        {cert.title}
                                    </h3>
                                    <p className="text-text-muted text-sm">{cert.issuer}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
