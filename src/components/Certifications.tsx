"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useInView } from "@/hooks/useInView";

const appreciationLetters = [
    {
        institution: "Karunya Institute of Technology and Sciences",
        title: "Web3: The Next Evolution of the Internet",
        date: "October 2024",
        audience: "Division of Electronics and Communication Engineering",
        note: "Recognized as a Resource Person for a technical seminar focused on Web3 and the future of internet technologies.",
        preview: "/appreciation-previews/karunya-letter.png",
        href: "/Appreciation%20Letters/Karunya%20Institute.pdf",
        accent: "from-cyan-500/25 via-blue-500/18 to-transparent",
    },
    {
        institution: "SRM Institute of Science and Technology",
        title: "Data Analysis in the Social Sciences (Python/R)",
        date: "March 2026",
        audience: "International Virtual Seminar",
        note: "Appreciated for delivering a session under a one-week international seminar on emerging computer science technologies for innovative learning and teaching.",
        preview: "/appreciation-previews/srm-letter.png",
        href: "/Appreciation%20Letters/SRM%20University.pdf",
        accent: "from-amber-500/20 via-indigo-500/15 to-transparent",
    },
    {
        institution: "VIVA Institute of Technology",
        title: "Web 3.0 and Blockchain",
        date: "August 2024",
        audience: "Computer Engineering Students",
        note: "Received a formal appreciation letter for conducting a motivating and informative webinar for second, third, and fourth year students.",
        preview: "/appreciation-previews/viva-letter.jpg",
        href: "/Appreciation%20Letters/VIVA%20Institute.jpg",
        accent: "from-violet-500/20 via-blue-500/18 to-transparent",
    },
];

const certifications = [
    {
        title: "Intro to Machine Learning",
        issuer: "Kaggle",
        icon: "🧠",
        color: "from-green-500/20 to-emerald-500/20",
        borderColor: "border-green-500/30",
    },
    {
        title: "Advanced SQL",
        issuer: "Kaggle",
        icon: "⚙️",
        color: "from-indigo-500/20 to-violet-500/20",
        borderColor: "border-indigo-500/30",
    },
    {
        title: "Intro to SQL",
        issuer: "Kaggle",
        icon: "🗄️",
        color: "from-cyan-500/20 to-blue-500/20",
        borderColor: "border-cyan-500/30",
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
                    <span className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-primary-light">
                        Speaking Recognition
                    </span>
                    <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                        Appreciation Letters & Certifications
                    </h2>
                    <p className="text-text-muted max-w-2xl mx-auto">
                        Formal recognition from institutions where I conducted technical
                        sessions, alongside certifications that strengthen my AI and data
                        foundations.
                    </p>
                </div>

                <div
                    className={`relative mb-10 overflow-hidden rounded-[2rem] border border-primary/20 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.18),transparent_35%),linear-gradient(135deg,rgba(11,19,36,0.98),rgba(10,20,38,0.96))] p-8 sm:p-10 transition-all duration-700 delay-100 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                        }`}
                >
                    <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.12),transparent_55%)]" />
                    <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary-light">
                                Beyond Coursework
                            </p>
                            <h3 className="mt-4 max-w-2xl text-3xl font-bold leading-tight text-white sm:text-4xl">
                                Recognized by multiple institutions for delivering technical sessions that students found practical, timely, and memorable.
                            </h3>
                            <p className="mt-5 max-w-2xl text-base leading-8 text-text-muted">
                                These appreciation letters reflect a part of my profile that
                                matters deeply to me: translating technical ideas into sessions
                                that are accessible, relevant, and genuinely useful for
                                learners. Across topics like Web3, Blockchain, and data
                                analysis, I&apos;ve been invited as a resource person and
                                formally acknowledged for the value of those sessions.
                            </p>
                            <div className="mt-6 flex flex-wrap gap-3">
                                {["20+ Technical Webinars", "3 Formal Letters", "AI/ML • Web3 • Data Analysis"].map((item) => (
                                    <span
                                        key={item}
                                        className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80"
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                            <div className="rounded-[1.5rem] border border-cyan-500/20 bg-cyan-500/8 p-5">
                                <p className="text-4xl font-bold text-white">
                                    <CountUp end={20} suffix="+" inView={inView} />
                                </p>
                                <p className="mt-2 text-sm uppercase tracking-[0.25em] text-cyan-200/80">
                                    Sessions Conducted
                                </p>
                            </div>
                            <div className="rounded-[1.5rem] border border-amber-400/20 bg-amber-400/8 p-5">
                                <p className="text-4xl font-bold text-white">3</p>
                                <p className="mt-2 text-sm uppercase tracking-[0.25em] text-amber-100/80">
                                    Institutes Recognized
                                </p>
                            </div>
                            <div className="rounded-[1.5rem] border border-indigo-400/20 bg-indigo-400/8 p-5">
                                <p className="text-4xl font-bold text-white">
                                    <CountUp end={1500} suffix="+" inView={inView} duration={1900} />
                                </p>
                                <p className="mt-2 text-sm uppercase tracking-[0.25em] text-indigo-100/80">
                                    Learners Reached
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                    {appreciationLetters.map((letter, i) => (
                        <div
                            key={letter.institution}
                            className={`group relative overflow-hidden rounded-[2rem] border border-border/50 bg-[linear-gradient(180deg,rgba(10,18,34,0.96),rgba(8,15,28,0.98))] transition-all duration-700 ${inView
                                    ? "opacity-100 translate-y-0"
                                    : "opacity-0 translate-y-8"
                                }`}
                            style={{ transitionDelay: `${200 + i * 120}ms` }}
                        >
                            <div
                                className={`absolute inset-x-0 top-0 h-28 bg-gradient-to-br ${letter.accent}`}
                            />
                            <div className="relative p-5">
                                <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-surface-light">
                                    <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,rgba(3,8,18,0.08)_45%,rgba(3,8,18,0.78)_100%)] z-10" />
                                    <Image
                                        src={letter.preview}
                                        alt={`${letter.institution} appreciation letter`}
                                        width={1200}
                                        height={1600}
                                        className="h-64 w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                                    />
                                    <div className="absolute inset-x-0 bottom-0 z-20 p-4">
                                        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/70">
                                            {letter.date}
                                        </p>
                                        <h3 className="mt-2 text-lg font-bold leading-snug text-white">
                                            {letter.title}
                                        </h3>
                                    </div>
                                </div>

                                <div className="mt-5">
                                    <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary-light">
                                        {letter.institution}
                                    </p>
                                    <p className="mt-2 text-sm text-white/80">
                                        {letter.audience}
                                    </p>
                                    <p className="mt-4 text-sm leading-7 text-text-muted">
                                        {letter.note}
                                    </p>
                                    <a
                                        href={letter.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-5 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-2 text-sm font-medium text-primary-light transition-all duration-300 hover:border-primary/45 hover:bg-primary/15 hover:text-white"
                                    >
                                        View Appreciation Letter
                                        <svg
                                            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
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
                    ))}
                </div>

                <div className="mt-16">
                    <div className="mb-8 flex flex-col items-start gap-2">
                        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary-light">
                            Certifications
                        </p>
                        <h3 className="text-2xl font-bold text-white">
                            Supporting credentials in machine learning and SQL
                        </h3>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-3">
                        {certifications.map((cert, i) => (
                            <div
                                key={cert.title}
                                className={`glass rounded-[1.75rem] p-6 card-hover relative overflow-hidden transition-all duration-700 ${inView
                                        ? "opacity-100 translate-y-0"
                                        : "opacity-0 translate-y-8"
                                    }`}
                                style={{ transitionDelay: `${500 + i * 100}ms` }}
                            >
                                <div
                                    className={`absolute top-0 right-0 h-24 w-24 rounded-full bg-gradient-to-bl ${cert.color} blur-3xl opacity-50`}
                                />
                                <div className="relative flex items-start gap-4">
                                    <div
                                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${cert.borderColor} bg-gradient-to-br ${cert.color} text-xl`}
                                    >
                                        {cert.icon}
                                    </div>
                                    <div>
                                        <h4 className="text-base font-bold text-white mb-1">
                                            {cert.title}
                                        </h4>
                                        <p className="text-sm text-text-muted">{cert.issuer}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

function CountUp({
    end,
    suffix = "",
    inView,
    duration = 1600,
}: {
    end: number;
    suffix?: string;
    inView: boolean;
    duration?: number;
}) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!inView) return;

        let frame = 0;
        const totalFrames = Math.max(1, Math.round(duration / 16));

        const tick = () => {
            frame += 1;
            const progress = frame / totalFrames;
            const eased = 1 - Math.pow(1 - progress, 3);
            const nextValue = Math.round(end * eased);

            setCount(nextValue);

            if (frame < totalFrames) {
                requestAnimationFrame(tick);
            }
        };

        const animation = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(animation);
    }, [duration, end, inView]);

    return (
        <>
            {count}
            {suffix}
        </>
    );
}
