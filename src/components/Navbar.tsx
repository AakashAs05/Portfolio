"use client";

import { useEffect, useState } from "react";
import Monogram from "./Monogram";

const navLinks = [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Work", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Research", href: "#education" },
    { label: "Recognition", href: "#certifications" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [progress, setProgress] = useState(0);
    const [active, setActive] = useState("");
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            const y = window.scrollY;
            const height = document.body.scrollHeight - window.innerHeight;
            setScrolled(y > 24);
            setProgress(height > 0 ? Math.min(1, y / height) : 0);
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const sections = navLinks
            .map((link) => document.querySelector(link.href))
            .filter((el): el is Element => Boolean(el));

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
                if (visible) setActive(`#${visible.target.id}`);
            },
            { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5] }
        );

        sections.forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, []);

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled
                ? "bg-paper/85 backdrop-blur-xl border-b border-line"
                : "bg-transparent border-b border-transparent"
                }`}
        >
            {/* Scroll progress */}
            <div
                className="absolute bottom-0 left-0 h-px bg-accent origin-left transition-transform duration-150 ease-out"
                style={{ width: "100%", transform: `scaleX(${progress})` }}
            />

            <nav className="wrap flex items-center justify-between py-4">
                {/* Monogram */}
                <a
                    href="#hero"
                    aria-label="Aakash Satheesh — back to top"
                    className="group flex items-center gap-3"
                >
                    <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-ink text-paper transition-colors duration-300 group-hover:bg-accent">
                        <Monogram className="h-full w-full" />
                    </span>
                    <span className="hidden sm:block">
                        <span className="block text-sm font-medium leading-tight text-ink">
                            Aakash Satheesh
                        </span>
                        <span className="mono-label block text-[0.65rem] leading-tight text-faint">
                            AI · Data · Automation
                        </span>
                    </span>
                </a>

                {/* Desktop links */}
                <div className="hidden items-center gap-1 lg:flex">
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className={`relative rounded-full px-3.5 py-2 text-[0.8rem] transition-colors duration-300 ${active === link.href
                                ? "text-ink"
                                : "text-muted hover:text-ink"
                                }`}
                        >
                            {link.label}
                            <span
                                className={`absolute inset-x-3.5 -bottom-0.5 h-px bg-accent transition-transform duration-300 ${active === link.href ? "scale-x-100" : "scale-x-0"
                                    }`}
                            />
                        </a>
                    ))}
                </div>

                <div className="flex items-center gap-3">
                    <a href="#contact" className="btn btn-solid hidden py-2.5 text-[0.8rem] sm:inline-flex">
                        Get in touch
                        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H9m8 0v8" />
                        </svg>
                    </a>

                    {/* Mobile toggle */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink lg:hidden"
                        aria-label="Toggle menu"
                        aria-expanded={mobileOpen}
                    >
                        <span className="relative block h-3 w-4">
                            <span
                                className={`absolute left-0 h-px w-full bg-ink transition-all duration-300 ${mobileOpen ? "top-1.5 rotate-45" : "top-0"
                                    }`}
                            />
                            <span
                                className={`absolute left-0 top-1.5 h-px w-full bg-ink transition-all duration-300 ${mobileOpen ? "opacity-0" : "opacity-100"
                                    }`}
                            />
                            <span
                                className={`absolute left-0 h-px w-full bg-ink transition-all duration-300 ${mobileOpen ? "top-1.5 -rotate-45" : "top-3"
                                    }`}
                            />
                        </span>
                    </button>
                </div>
            </nav>

            {/* Mobile menu */}
            <div
                className={`overflow-hidden border-t border-line bg-paper/95 backdrop-blur-xl transition-all duration-500 lg:hidden ${mobileOpen ? "max-h-[32rem]" : "max-h-0 border-transparent"
                    }`}
            >
                <div className="wrap flex flex-col py-4">
                    {navLinks.map((link, i) => (
                        <a
                            key={link.label}
                            href={link.href}
                            onClick={() => setMobileOpen(false)}
                            className="flex items-baseline justify-between border-b border-line-soft py-3.5 text-base text-ink"
                        >
                            {link.label}
                            <span className="mono-label text-[0.65rem] text-faint">
                                0{i + 1}
                            </span>
                        </a>
                    ))}
                    <a
                        href="#contact"
                        onClick={() => setMobileOpen(false)}
                        className="btn btn-solid mt-5"
                    >
                        Get in touch
                    </a>
                </div>
            </div>
        </header>
    );
}
