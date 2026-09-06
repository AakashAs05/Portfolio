"use client";

import Reveal from "./Reveal";

const contributions = [
    "Collaborated with the team to provide students with practical, project-based experience through a virtual internship program",
    "Coordinated student onboarding, mentor allocation, and task progression to support structured learning throughout the internship cycle",
    "Conducted seminars on Blockchain, AI/ML, and Data Analytics to broaden student technical exposure",
    "Introduced a milestone-based reward initiative to improve participation, completion, and engagement within the program",
];

const tools = [
    "Program Coordination",
    "Student Support",
    "Technical Seminars",
    "Virtual Internship Operations",
];

export default function Experience() {
    return (
        <section id="experience" className="sect relative">
            <div className="wrap">
                <Reveal>
                    <div className="flex flex-col gap-5 border-t border-ink pt-6 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <span className="index-tag text-faint">02 / EXPERIENCE</span>
                            <h2 className="display mt-5 text-[2.4rem] sm:text-[3.2rem]">
                                Operating <span className="serif-accent">programs</span>,
                                <br className="hidden sm:block" /> not just projects.
                            </h2>
                        </div>
                        <p className="max-w-sm text-sm leading-relaxed text-muted">
                            Experience that reflects strong fundamentals in operations,
                            structured systems, communication, and automation.
                        </p>
                    </div>
                </Reveal>

                <Reveal delay={100}>
                    <article className="mt-14 grid gap-10 border-t border-line pt-10 lg:grid-cols-[0.32fr_0.68fr] lg:gap-16">
                        {/* Meta column */}
                        <div className="lg:sticky lg:top-28 lg:self-start">
                            <div className="flex items-center gap-4">
                                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-lg font-semibold text-paper">
                                    S
                                </span>
                                <div>
                                    <h3 className="text-xl font-semibold">ShadowFox</h3>
                                    <p className="mono-label text-[0.7rem] text-faint">REMOTE</p>
                                </div>
                            </div>

                            <dl className="mt-8 space-y-4 border-t border-line pt-6">
                                <div>
                                    <dt className="mono-label text-[0.66rem] uppercase tracking-[0.18em] text-faint">
                                        Role
                                    </dt>
                                    <dd className="mt-1 text-sm font-medium">
                                        Program Coordinator
                                    </dd>
                                </div>
                                <div>
                                    <dt className="mono-label text-[0.66rem] uppercase tracking-[0.18em] text-faint">
                                        Scope
                                    </dt>
                                    <dd className="mt-1 text-sm font-medium">
                                        Student Program Operations &amp; Technical Enablement
                                    </dd>
                                </div>
                                <div>
                                    <dt className="mono-label text-[0.66rem] uppercase tracking-[0.18em] text-faint">
                                        Period
                                    </dt>
                                    <dd className="mt-1 inline-flex items-center gap-2 text-sm font-medium">
                                        Jan 2024
                                        <span className="h-px w-4 bg-line" />
                                        Present
                                        <span className="dot-live" />
                                    </dd>
                                </div>
                            </dl>
                        </div>

                        {/* Body column */}
                        <div>
                            <p className="text-[1.15rem] leading-[1.65] tracking-[-0.01em] text-ink">
                                At ShadowFox, I supported a virtual internship program by helping
                                coordinate student onboarding, mentor alignment, communication,
                                and learning flow across project-based cohorts.
                            </p>
                            <p className="mt-5 max-w-2xl leading-relaxed text-muted">
                                The role strengthened my skills in program operations, technical
                                communication, student support, and presenting emerging topics
                                such as AI/ML, Blockchain, and Data Analytics in a structured
                                learning environment.
                            </p>

                            <div className="mt-10">
                                <p className="mono-label text-[0.66rem] uppercase tracking-[0.2em] text-faint">
                                    Key contributions
                                </p>
                                <ul className="mt-4 border-t border-line">
                                    {contributions.map((item, i) => (
                                        <li
                                            key={item}
                                            className="group grid gap-3 border-b border-line py-5 sm:grid-cols-[auto_1fr] sm:gap-6"
                                        >
                                            <span className="mono-label text-[0.68rem] text-accent">
                                                0{i + 1}
                                            </span>
                                            <span className="text-sm leading-relaxed text-muted transition-colors duration-300 group-hover:text-ink">
                                                {item}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="mt-8 flex flex-wrap gap-2">
                                {tools.map((tool) => (
                                    <span key={tool} className="chip">
                                        {tool}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </article>
                </Reveal>
            </div>
        </section>
    );
}
