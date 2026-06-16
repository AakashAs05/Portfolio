"use client";

import { useRef, useState } from "react";
import { useInView } from "@/hooks/useInView";

export default function Contact() {
    const ref = useRef<HTMLElement>(null);
    const inView = useInView(ref);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Open mailto with the form data
        const subject = encodeURIComponent(
            `Portfolio Inquiry from ${formData.name}`
        );
        const body = encodeURIComponent(
            `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
        );
        window.open(
            `mailto:madheshakash@gmail.com?subject=${subject}&body=${body}`
        );
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
    };

    return (
        <section id="contact" ref={ref} className="section-padding relative">
            <div className="bg-orb w-[400px] h-[400px] bg-primary/15 bottom-0 left-1/2 -translate-x-1/2 absolute" />

            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div
                    className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                        }`}
                >
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                        Get in Touch
                    </h2>
                    <p className="text-text-muted max-w-2xl mx-auto">
                        If you have a graduate role, internship, collaboration idea, or just
                        want to connect, I&apos;d be glad to hear from you.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
                    {/* Left: Contact Info */}
                    <div
                        className={`space-y-6 transition-all duration-700 delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                            }`}
                    >
                        {/* Email */}
                        <a
                            href="mailto:madheshakash@gmail.com"
                            className="glass rounded-2xl p-5 flex items-center gap-4 card-hover block"
                        >
                            <div className="w-12 h-12 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center shrink-0">
                                <svg
                                    className="w-5 h-5 text-primary"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                    />
                                </svg>
                            </div>
                            <div>
                                <p className="text-xs text-text-dim uppercase tracking-wider font-medium">
                                    Email
                                </p>
                                <p className="text-white text-sm font-medium">
                                    madheshakash@gmail.com
                                </p>
                            </div>
                        </a>

                        {/* LinkedIn */}
                        <a
                            href="https://www.linkedin.com/in/aakashsatheesh/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="glass rounded-2xl p-5 flex items-center gap-4 card-hover block"
                        >
                            <div className="w-12 h-12 rounded-xl bg-blue-600/15 border border-blue-600/25 flex items-center justify-center shrink-0">
                                <svg
                                    className="w-5 h-5 text-blue-400"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-xs text-text-dim uppercase tracking-wider font-medium">
                                    LinkedIn
                                </p>
                                <p className="text-white text-sm font-medium">
                                    linkedin.com/in/aakashsatheesh
                                </p>
                            </div>
                        </a>

                        {/* GitHub */}
                        <a
                            href="https://github.com/AakashAs05"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="glass rounded-2xl p-5 flex items-center gap-4 card-hover block"
                        >
                            <div className="w-12 h-12 rounded-xl bg-gray-600/15 border border-gray-600/25 flex items-center justify-center shrink-0">
                                <svg
                                    className="w-5 h-5 text-gray-300"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-xs text-text-dim uppercase tracking-wider font-medium">
                                    GitHub
                                </p>
                                <p className="text-white text-sm font-medium">
                                    github.com/AakashAs05
                                </p>
                            </div>
                        </a>

                        {/* Phone */}
                        <div className="glass rounded-2xl p-5 flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-green-600/15 border border-green-600/25 flex items-center justify-center shrink-0">
                                <svg
                                    className="w-5 h-5 text-green-400"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                    />
                                </svg>
                            </div>
                            <div>
                                <p className="text-xs text-text-dim uppercase tracking-wider font-medium">
                                    Phone
                                </p>
                                <p className="text-white text-sm font-medium">
                                    +61 468 457 515
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right: Contact Form */}
                    <div
                        className={`transition-all duration-700 delay-400 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                            }`}
                    >
                        <form
                            onSubmit={handleSubmit}
                            className="glass rounded-3xl p-8 space-y-5"
                        >
                            <div>
                                <label className="text-xs text-text-dim uppercase tracking-wider font-medium block mb-2">
                                    Your Name
                                </label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) =>
                                        setFormData({ ...formData, name: e.target.value })
                                    }
                                    className="w-full bg-surface-lighter border border-border/50 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-primary/60 transition-colors placeholder:text-text-dim"
                                    placeholder="John Doe"
                                    required
                                />
                            </div>
                            <div>
                                <label className="text-xs text-text-dim uppercase tracking-wider font-medium block mb-2">
                                    Your Email
                                </label>
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) =>
                                        setFormData({ ...formData, email: e.target.value })
                                    }
                                    className="w-full bg-surface-lighter border border-border/50 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-primary/60 transition-colors placeholder:text-text-dim"
                                    placeholder="john@example.com"
                                    required
                                />
                            </div>
                            <div>
                                <label className="text-xs text-text-dim uppercase tracking-wider font-medium block mb-2">
                                    Message
                                </label>
                                <textarea
                                    rows={5}
                                    value={formData.message}
                                    onChange={(e) =>
                                        setFormData({ ...formData, message: e.target.value })
                                    }
                                    className="w-full bg-surface-lighter border border-border/50 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-primary/60 transition-colors placeholder:text-text-dim resize-none"
                                    placeholder="Tell me about the opportunity..."
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-primary hover:bg-primary-dark text-white font-medium py-3.5 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-primary/25"
                            >
                                {submitted ? "✓ Opening Email Client..." : "Send Message"}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
