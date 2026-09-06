"use client";

import { useState } from "react";
import Reveal from "./Reveal";

const channels = [
    {
        label: "Email",
        value: "madheshakash@gmail.com",
        href: "mailto:madheshakash@gmail.com",
    },
    {
        label: "LinkedIn",
        value: "linkedin.com/in/aakashsatheesh",
        href: "https://www.linkedin.com/in/aakashsatheesh/",
    },
    {
        label: "GitHub",
        value: "github.com/AakashAs05",
        href: "https://github.com/AakashAs05",
    },
    {
        label: "Phone",
        value: "+61 468 457 515",
        href: "tel:+61468457515",
    },
];

export default function Contact() {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
        const body = encodeURIComponent(
            `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
        );
        window.open(`mailto:madheshakash@gmail.com?subject=${subject}&body=${body}`);
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
    };

    const field =
        "w-full rounded-xl border border-line-dark bg-void-soft px-4 py-3.5 text-sm text-chalk outline-none transition-colors duration-300 placeholder:text-chalk-muted/60 focus:border-accent";

    return (
        <section id="contact" className="sect relative bg-void text-chalk">
            <div className="wrap">
                <Reveal>
                    <div className="border-t border-chalk/90 pt-6">
                        <span className="index-tag text-chalk-muted">07 / CONTACT</span>
                        <h2 className="display mt-6 max-w-4xl text-[2.8rem] text-chalk sm:text-[4rem] lg:text-[4.75rem]">
                            Let&apos;s build something{" "}
                            <span className="serif-accent">worth</span> shipping
                            <span className="text-accent">.</span>
                        </h2>
                        <p className="mt-7 max-w-xl leading-relaxed text-chalk-muted">
                            Graduate role, internship, research collaboration, or just a good
                            conversation about AI systems. I&apos;d be glad to hear from you.
                        </p>
                    </div>
                </Reveal>

                <div className="mt-16 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
                    {/* Channels */}
                    <Reveal delay={80}>
                        <div className="border-t border-line-dark">
                            {channels.map((channel) => (
                                <a
                                    key={channel.label}
                                    href={channel.href}
                                    target={channel.href.startsWith("http") ? "_blank" : undefined}
                                    rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
                                    className="group flex items-center justify-between gap-6 border-b border-line-dark py-6 transition-colors duration-400 hover:border-accent"
                                >
                                    <span>
                                        <span className="mono-label block text-[0.64rem] uppercase tracking-[0.2em] text-chalk-muted">
                                            {channel.label}
                                        </span>
                                        <span className="mt-2 block text-base text-chalk transition-colors duration-300 group-hover:text-accent sm:text-lg">
                                            {channel.value}
                                        </span>
                                    </span>
                                    <svg
                                        className="h-5 w-5 shrink-0 text-chalk-muted transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent"
                                        viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H9m8 0v8" />
                                    </svg>
                                </a>
                            ))}

                            <div className="mt-8 flex items-center gap-3">
                                <span className="dot-live" />
                                <span className="eyebrow text-chalk-muted">
                                    Currently in Sydney · Replies within a day
                                </span>
                            </div>
                        </div>
                    </Reveal>

                    {/* Form */}
                    <Reveal delay={140}>
                        <form
                            onSubmit={handleSubmit}
                            className="rounded-[1.5rem] border border-line-dark bg-void-soft/60 p-6 sm:p-8"
                        >
                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <label
                                        htmlFor="name"
                                        className="mono-label mb-2 block text-[0.64rem] uppercase tracking-[0.2em] text-chalk-muted"
                                    >
                                        Your name
                                    </label>
                                    <input
                                        id="name"
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) =>
                                            setFormData({ ...formData, name: e.target.value })
                                        }
                                        className={field}
                                        placeholder="Jane Doe"
                                        required
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="mono-label mb-2 block text-[0.64rem] uppercase tracking-[0.2em] text-chalk-muted"
                                    >
                                        Your email
                                    </label>
                                    <input
                                        id="email"
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) =>
                                            setFormData({ ...formData, email: e.target.value })
                                        }
                                        className={field}
                                        placeholder="jane@company.com"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="mt-5">
                                <label
                                    htmlFor="message"
                                    className="mono-label mb-2 block text-[0.64rem] uppercase tracking-[0.2em] text-chalk-muted"
                                >
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    rows={6}
                                    value={formData.message}
                                    onChange={(e) =>
                                        setFormData({ ...formData, message: e.target.value })
                                    }
                                    className={`${field} resize-none`}
                                    placeholder="Tell me about the role or the problem you're solving..."
                                    required
                                />
                            </div>

                            <button type="submit" className="btn btn-invert mt-7 w-full">
                                {submitted ? "Opening your email client…" : "Send message"}
                                {!submitted && (
                                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-6-6m6 6l-6 6" />
                                    </svg>
                                )}
                            </button>

                            <p className="mono-label mt-4 text-center text-[0.64rem] text-chalk-muted">
                                This opens your mail app with the message pre-filled.
                            </p>
                        </form>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
