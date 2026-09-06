type Props = {
    className?: string;
};

/**
 * Circular rotating "open to work" seal. Replaces the old status pill:
 * it says the same thing without looking like a badge component.
 */
export default function AvailabilityStamp({ className = "" }: Props) {
    return (
        <a
            href="#contact"
            aria-label="Open to graduate roles in Sydney, Australia. Get in touch."
            className={`group relative flex h-full w-full items-center justify-center rounded-full bg-ink shadow-[0_0_0_6px_var(--color-paper)] transition-transform duration-500 hover:scale-[1.06] ${className}`}
        >
            <svg
                viewBox="0 0 100 100"
                className="stamp-rotate h-full w-full"
                aria-hidden="true"
            >
                <defs>
                    <path
                        id="stamp-arc"
                        d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                        fill="none"
                    />
                </defs>
                <text
                    fill="currentColor"
                    className="fill-chalk"
                    style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "7.4px",
                        letterSpacing: "0.19em",
                    }}
                >
                    <textPath href="#stamp-arc" startOffset="0">
                        OPEN TO GRADUATE ROLES • SYDNEY, AU •
                    </textPath>
                </text>
            </svg>

            {/* Centre mark */}
            <span className="absolute flex flex-col items-center gap-1.5">
                <span className="dot-live" />
                <svg
                    className="h-3.5 w-3.5 text-chalk transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.6}
                    aria-hidden="true"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H9m8 0v8" />
                </svg>
            </span>
        </a>
    );
}
