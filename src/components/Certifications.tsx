"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useInView } from "@/hooks/useInView";
import Reveal from "./Reveal";

const appreciationLetters = [
    {
        institution: "Karunya Institute of Technology and Sciences",
        title: "Web3: The Next Evolution of the Internet",
        date: "October 2024",
        audience: "Division of Electronics and Communication Engineering",
        note: "Recognized as a Resource Person for a technical seminar focused on Web3 and the future of internet technologies.",
        preview: "/appreciation-previews/karunya-letter.png",
        href: "/Appreciation%20Letters/Karunya%20Institute.pdf",
    },
    {
        institution: "SRM Institute of Science and Technology",
        title: "Data Analysis in the Social Sciences (Python / R)",
        date: "March 2026",
        audience: "International Virtual Seminar",
        note: "Appreciated for delivering a session under a one-week international seminar on emerging computer science technologies for innovative learning and teaching.",
        preview: "/appreciation-previews/srm-letter.png",
        href: "/Appreciation%20Letters/SRM%20University.pdf",
    },
    {
        institution: "VIVA Institute of Technology",
        title: "Web 3.0 and Blockchain",
        date: "August 2024",
        audience: "Computer Engineering Students",
        note: "Received a formal appreciation letter for conducting a motivating and informative webinar for second, third, and fourth year students.",
        preview: "/appreciation-previews/viva-letter.jpg",
        href: "/Appreciation%20Letters/VIVA%20Institute.jpg",
    },
];

const certifications = [
    { title: "Intro to Machine Learning", issuer: "Kaggle", code: "ML" },
    { title: "Advanced SQL", issuer: "Kaggle", code: "SQL+" },
    { title: "Intro to SQL", issuer: "Kaggle", code: "SQL" },
];

export default function Certifications() {
    const ref = useRef<HTMLElement>(null);
    const inView = useInView(ref);

    return (
        <section id="certifications" ref={ref} className="sect relative">
            <div className="wrap">
                <Reveal>
                    <div className="flex flex-col gap-5 border-t border-ink pt-6 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <span className="index-tag text-faint">06 / RECOGNITION</span>
                            <h2 className="display mt-5 max-w-3xl text-[2.4rem] sm:text-[3.2rem]">
                                Invited to teach, then{" "}
                                <span className="serif-accent">thanked</span> in writing.
                            </h2>
                        </div>
                        <p className="max-w-sm text-sm leading-relaxed text-muted">
                            Formal recognition from institutions where I ran technical
                            sessions, alongside credentials that back the fundamentals.
                        </p>
                    </div>
                </Reveal>

                {/* Stat rail */}
                <Reveal delay={80}>
                    <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-[1.5rem] border border-line bg-line sm:grid-cols-3">
                        <div className="bg-card p-7">
                            <p className="text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">
                                <CountUp end={20} suffix="+" inView={inView} />
                            </p>
                            <p className="mono-label mt-3 text-[0.66rem] uppercase tracking-[0.18em] text-faint">
                                Sessions conducted
                            </p>
                        </div>
                        <div className="bg-card p-7">
                            <p className="text-4xl font-semibold tracking-[-0.05em] text-accent sm:text-5xl">
                                <CountUp end={3} inView={inView} duration={900} />
                            </p>
                            <p className="mono-label mt-3 text-[0.66rem] uppercase tracking-[0.18em] text-faint">
                                Institutes recognised
                            </p>
                        </div>
                        <div className="bg-card p-7">
                            <p className="text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">
                                <CountUp end={1500} suffix="+" inView={inView} duration={1900} />
                            </p>
                            <p className="mono-label mt-3 text-[0.66rem] uppercase tracking-[0.18em] text-faint">
                                Learners reached
                            </p>
                        </div>
                    </div>
                </Reveal>

                <Reveal delay={100}>
                    <p className="mt-12 max-w-3xl text-[1.2rem] leading-[1.6] tracking-[-0.015em]">
                        These letters cover the part of my profile that matters most to me:
                        translating technical ideas into sessions that are accessible,
                        relevant, and genuinely useful for learners, across Web3, Blockchain,
                        and data analysis.
                    </p>
                </Reveal>

                {/* Letters */}
                <div className="mt-12 grid gap-6 lg:grid-cols-3">
                    {appreciationLetters.map((letter, i) => (
                        <Reveal key={letter.institution} delay={i * 90}>
                            <article className="offset-hover offset-hover-blue group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-line bg-card">
                                <div className="relative aspect-[4/3] overflow-hidden border-b border-line bg-paper">
                                    <Image
                                        src={letter.preview}
                                        alt={`${letter.institution} appreciation letter`}
                                        width={1200}
                                        height={1600}
                                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                                    />
                                    <span className="absolute left-4 top-4 rounded-full bg-ink/85 px-3 py-1.5 backdrop-blur">
                                        <span className="eyebrow text-[0.6rem] text-chalk">
                                            {letter.date}
                                        </span>
                                    </span>
                                </div>

                                <div className="flex flex-1 flex-col p-6">
                                    <h3 className="text-lg font-semibold leading-snug">
                                        {letter.title}
                                    </h3>
                                    <p className="mono-label mt-3 text-[0.68rem] uppercase tracking-[0.14em] text-accent">
                                        {letter.institution}
                                    </p>
                                    <p className="mt-1.5 text-sm text-muted">{letter.audience}</p>
                                    <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                                        {letter.note}
                                    </p>
                                    <a
                                        href={letter.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="link-arrow mt-6"
                                    >
                                        View letter
                                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H9m8 0v8" />
                                        </svg>
                                    </a>
                                </div>
                            </article>
                        </Reveal>
                    ))}
                </div>

                {/* Certifications */}
                <Reveal delay={80}>
                    <div className="mt-20">
                        <div className="flex items-end justify-between border-b border-line pb-5">
                            <h3 className="text-xl font-semibold">Certifications</h3>
                            <p className="mono-label text-[0.68rem] uppercase tracking-[0.18em] text-faint">
                                03 credentials
                            </p>
                        </div>

                        {certifications.map((cert) => (
                            <div
                                key={cert.title}
                                className="group flex items-center justify-between gap-6 border-b border-line py-5 transition-colors duration-300 hover:bg-card"
                            >
                                <div className="flex items-center gap-5">
                                    <span className="mono-label flex h-10 w-14 shrink-0 items-center justify-center rounded-xl border border-line bg-card text-[0.66rem] text-accent transition-colors duration-300 group-hover:border-accent">
                                        {cert.code}
                                    </span>
                                    <span className="text-base font-medium">{cert.title}</span>
                                </div>
                                <span className="mono-label shrink-0 text-[0.68rem] uppercase tracking-[0.16em] text-faint">
                                    {cert.issuer}
                                </span>
                            </div>
                        ))}
                    </div>
                </Reveal>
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
            setCount(Math.round(end * eased));
            if (frame < totalFrames) requestAnimationFrame(tick);
        };

        const animation = requestAnimationFrame(tick);
        // Safety net: if rAF is throttled (background tab, reduced motion),
        // land on the real number rather than leaving a stale 0 on screen.
        const settle = setTimeout(() => setCount(end), duration + 250);

        return () => {
            cancelAnimationFrame(animation);
            clearTimeout(settle);
        };
    }, [duration, end, inView]);

    return (
        <>
            {count}
            {suffix}
        </>
    );
}
