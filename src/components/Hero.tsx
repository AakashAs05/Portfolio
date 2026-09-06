"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import AvailabilityStamp from "./AvailabilityStamp";

const stats = [
    { value: "05", label: "IEEE Publications" },
    { value: "20+", label: "Technical Sessions" },
    { value: "9.3", label: "Undergrad CGPA" },
    { value: "03", label: "Institutions Recognised" },
];

export default function Hero() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setVisible(true), 120);
        return () => clearTimeout(timer);
    }, []);

    const step = `transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`;

    return (
        <section id="hero" className="relative overflow-hidden pb-20 pt-32 sm:pb-24 lg:pb-28 lg:pt-44">
            <div className="wrap relative">
                <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
                    {/* ---- Left: statement ---- */}
                    <div>
                        <h1
                            className={`display text-[2.35rem] sm:text-[3.5rem] lg:text-[4.6rem] xl:text-[5rem] ${step}`}
                            style={{ transitionDelay: "0ms" }}
                        >
                            <span className="block">Aakash Satheesh</span>
                            <span className="block text-faint">builds AI, data &amp;</span>
                            <span className="block">
                                <span className="serif-accent">automation</span> systems
                                <span className="text-accent">.</span>
                            </span>
                        </h1>

                        <p
                            className={`mt-8 max-w-xl text-[1.0625rem] leading-relaxed text-muted ${step}`}
                            style={{ transitionDelay: "110ms" }}
                        >
                            Data Science &amp; AI graduate of the University of Sydney. I build
                            AI and full-stack products through client-facing capstone work,
                            document intelligence systems, IEEE research, and technical program
                            experience.
                        </p>

                        <div
                            className={`mt-10 flex flex-wrap items-center gap-3 ${step}`}
                            style={{ transitionDelay: "200ms" }}
                        >
                            <a href="#projects" className="btn btn-solid">
                                See selected work
                                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-6-6m6 6l-6 6" />
                                </svg>
                            </a>
                            <a href="#contact" className="btn btn-ghost">
                                Let&apos;s connect
                            </a>
                        </div>
                    </div>

                    {/* ---- Right: portrait ---- */}
                    <div
                        className={`relative mx-auto w-full max-w-[26rem] ${step}`}
                        style={{ transitionDelay: "180ms" }}
                    >
                        {/* Offset accent block */}
                        <div className="absolute -bottom-4 -right-4 h-full w-full rounded-[2rem] bg-accent" />
                        <div className="absolute -bottom-2 -right-2 h-full w-full rounded-[2rem] border border-ink/12" />

                        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-ink bg-void">
                            <Image
                                src="/Aakash_S-Img.png"
                                alt="Portrait of Aakash Satheesh"
                                fill
                                priority
                                sizes="(max-width: 1024px) 90vw, 26rem"
                                className="object-cover object-top object-[53%_top] scale-[1.04] grayscale-[18%] contrast-[1.03]"
                            />
                            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(8,9,10,0.5)_100%)]" />
                        </div>

                        {/* Floating hairline card */}
                        <div className="float-slow absolute -left-4 top-10 hidden rounded-2xl border border-line bg-card/95 px-4 py-3 shadow-[0_16px_40px_-24px_rgba(8,9,10,0.4)] backdrop-blur sm:block">
                            <p className="text-xl font-semibold leading-none">05</p>
                            <p className="mono-label mt-1.5 text-[0.65rem] text-faint">
                                IEEE PAPERS
                            </p>
                        </div>

                        {/* Availability seal */}
                        <div className="absolute -left-2 bottom-6 z-20 h-24 w-24 sm:-left-12 sm:bottom-8 sm:h-32 sm:w-32">
                            <AvailabilityStamp />
                        </div>
                    </div>
                </div>

                {/* ---- Stat rail: spans the column-rule grid, content inset from every rule ---- */}
                <div
                    className={`mt-24 grid grid-cols-2 border-t border-line lg:mt-32 lg:-mx-6 lg:grid-cols-4 ${step}`}
                    style={{ transitionDelay: "280ms" }}
                >
                    {stats.map((stat, i) => (
                        <div
                            key={stat.label}
                            className={`py-6 lg:px-6 ${i % 2 === 1 ? "border-l border-line pl-6" : ""
                                } ${i > 0 ? "lg:border-l lg:border-line" : ""}`}
                        >
                            <p className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
                                {stat.value}
                            </p>
                            <p className="mono-label mt-2 text-[0.68rem] uppercase tracking-[0.18em] text-faint">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
