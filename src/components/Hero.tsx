"use client";

import { useEffect, useState } from "react";

const stats = [
    { value: "5", label: "IEEE Papers" },
    { value: "2", label: "Featured Projects" },
    { value: "9.3", label: "CGPA" },
    { value: "1", label: "Operations Role" },
];

export default function Hero() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setVisible(true), 200);
        return () => clearTimeout(timer);
    }, []);

    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center section-padding pt-28 overflow-hidden"
        >
            {/* Background gradient orbs */}
            <div className="bg-orb w-[500px] h-[500px] bg-primary/20 -top-40 -right-40 absolute" />
            <div className="bg-orb w-[400px] h-[400px] bg-blue-600/15 bottom-20 -left-20 absolute" />

            <div className="max-w-7xl mx-auto w-full">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left: Text */}
                    <div
                        className={`transition-all duration-1000 ${visible
                                ? "opacity-100 translate-y-0"
                                : "opacity-0 translate-y-8"
                            }`}
                    >
                        <div className="inline-flex items-center gap-2 bg-surface-light/80 border border-border/50 rounded-full px-4 py-2 mb-6 shadow-[0_0_30px_rgba(59,130,246,0.08)]">
                            <span className="w-2 h-2 bg-accent-green rounded-full animate-pulse" />
                            <span className="text-xs text-text-muted font-medium">
                                Student Portfolio • Open to Graduate Opportunities
                            </span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                            Hi, I&apos;m Aakash Satheesh.
                            <br />
                            <span className="text-white/90">I&apos;m</span>{" "}
                            <span className="gradient-text">Exploring AI, Data</span>
                            <br />
                            <span className="gradient-text">& Automation.</span>
                        </h1>

                        <p className="text-text-muted text-lg max-w-xl mb-8 leading-relaxed">
                            Master&apos;s student in Data Science & AI at the University of
                            Sydney, building AI and full-stack projects through client-facing
                            capstone work, document intelligence systems, research, and
                            technical program experience.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <a
                                href="#contact"
                                className="bg-primary hover:bg-primary-dark text-white font-medium px-7 py-3.5 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 hover:scale-105"
                            >
                                Let&apos;s Connect
                            </a>
                            <a
                                href="#projects"
                                className="glass-light text-text hover:text-white font-medium px-7 py-3.5 rounded-full transition-all duration-300 hover:border-primary/40"
                            >
                                See My Work
                            </a>
                        </div>
                    </div>

                    {/* Right: Avatar + Stats */}
                    <div
                        className={`relative flex justify-center transition-all duration-1000 delay-300 ${visible
                                ? "opacity-100 translate-y-0"
                                : "opacity-0 translate-y-8"
                            }`}
                    >
                        {/* Avatar Container */}
                        <div className="relative">
                            {/* Glow behind avatar */}
                            <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl scale-110" />

                            {/* Avatar */}
                            <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-[2rem] overflow-hidden border-2 border-border glow-blue">
                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#2563eb_0%,#0f1d32_40%,#08111f_100%)]" />
                                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),transparent_35%)]" />
                                <div className="relative w-full h-full flex items-center justify-center">
                                    <div className="w-40 h-40 rounded-full border border-white/10 bg-white/5 flex items-center justify-center shadow-[0_0_60px_rgba(37,99,235,0.18)]">
                                        <svg
                                            className="w-24 h-24 text-text-dim"
                                            fill="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                                        </svg>
                                    </div>
                                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-black/25 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-text-muted">
                                        Placeholder Portrait
                                    </div>
                                </div>
                            </div>

                            {/* Floating stat badges */}
                            <div className="absolute -top-4 -right-8 sm:-right-12 animate-float">
                                <StatBadge value={stats[0].value} label={stats[0].label} />
                            </div>
                            <div className="absolute top-1/4 -left-16 sm:-left-24 animate-float-delayed">
                                <StatBadge value={stats[1].value} label={stats[1].label} />
                            </div>
                            <div className="absolute -bottom-4 -right-4 sm:-right-8 animate-float-slow">
                                <StatBadge value={stats[2].value} label={stats[2].label} />
                            </div>
                            <div className="absolute bottom-1/4 -left-12 sm:-left-20 animate-float">
                                <StatBadge value={stats[3].value} label={stats[3].label} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Stats Bar */}
                <div
                    className={`mt-16 lg:mt-20 glass rounded-2xl px-6 py-6 grid grid-cols-2 sm:grid-cols-4 gap-6 transition-all duration-1000 delay-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                        }`}
                >
                    {stats.map((stat) => (
                        <div key={stat.label} className="text-center">
                            <p className="text-2xl sm:text-3xl font-bold text-white">
                                {stat.value}
                                {stat.value !== "9.3" && "+"}
                            </p>
                            <p className="text-sm text-text-muted mt-1">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function StatBadge({ value, label }: { value: string; label: string }) {
    return (
        <div className="glass rounded-2xl px-4 py-3 text-center min-w-[100px] animate-pulse-glow">
            <p className="text-xl font-bold text-white">
                {value}
                {value !== "9.3" && "+"}
            </p>
            <p className="text-xs text-text-muted mt-0.5">{label}</p>
        </div>
    );
}
