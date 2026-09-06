import Monogram from "./Monogram";

const navGroups = [
    {
        label: "Navigate",
        links: [
            { name: "Home", href: "#hero" },
            { name: "About", href: "#about" },
            { name: "Experience", href: "#experience" },
            { name: "Work", href: "#projects" },
        ],
    },
    {
        label: "More",
        links: [
            { name: "Skills", href: "#skills" },
            { name: "Research", href: "#education" },
            { name: "Recognition", href: "#certifications" },
            { name: "Contact", href: "#contact" },
        ],
    },
];

const socials = [
    {
        name: "LinkedIn",
        href: "https://www.linkedin.com/in/aakashsatheesh/",
        path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
    },
    {
        name: "GitHub",
        href: "https://github.com/AakashAs05",
        path: "M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z",
    },
];

export default function Footer() {
    return (
        <footer className="relative overflow-hidden bg-void text-chalk">
            <div className="wrap">
                <div className="grid gap-12 border-t border-line-dark py-16 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
                    <div>
                        <div className="flex items-center gap-3">
                            <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-chalk text-void">
                                <Monogram className="h-full w-full" />
                            </span>
                            <span className="eyebrow text-chalk-muted">
                                AI · Data · Automation
                            </span>
                        </div>
                        <p className="mt-7 max-w-md text-[1.15rem] leading-[1.6] tracking-[-0.015em] text-chalk">
                            Building practical AI and data systems, and{" "}
                            <span className="serif-accent">explaining</span> them clearly.
                        </p>

                        <div className="mt-8 flex items-center gap-3">
                            {socials.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.name}
                                    className="flex h-11 w-11 items-center justify-center rounded-full border border-line-dark text-chalk-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-chalk"
                                >
                                    <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="currentColor">
                                        <path d={social.path} />
                                    </svg>
                                </a>
                            ))}
                            <a
                                href="mailto:madheshakash@gmail.com"
                                aria-label="Email"
                                className="flex h-11 w-11 items-center justify-center rounded-full border border-line-dark text-chalk-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-chalk"
                            >
                                <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-8">
                        {navGroups.map((group) => (
                            <div key={group.label}>
                                <p className="mono-label text-[0.64rem] uppercase tracking-[0.2em] text-chalk-muted">
                                    {group.label}
                                </p>
                                <ul className="mt-5 space-y-3">
                                    {group.links.map((link) => (
                                        <li key={link.name}>
                                            <a
                                                href={link.href}
                                                className="text-sm text-chalk/80 transition-colors duration-300 hover:text-accent"
                                            >
                                                {link.name}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Oversized wordmark */}
                <div className="relative select-none border-t border-line-dark pt-10">
                    <p className="display whitespace-nowrap text-[min(9.9vw,127px)] leading-[0.82] tracking-[-0.05em] text-chalk/[0.07]">
                        AAKASH SATHEESH
                    </p>
                </div>

                <div className="flex flex-col gap-3 border-t border-line-dark py-6 sm:flex-row sm:items-center sm:justify-between">
                    <p className="mono-label text-[0.68rem] text-chalk-muted">
                        © {new Date().getFullYear()} Aakash Satheesh
                    </p>
                    <p className="mono-label text-[0.68rem] text-chalk-muted">
                        Built with Next.js · Sydney, Australia
                    </p>
                </div>
            </div>
        </footer>
    );
}
