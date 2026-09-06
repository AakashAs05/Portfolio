/**
 * The "ASH" wordmark — the same letterforms as src/app/icon.svg, so the navbar,
 * the footer, and the favicon all render one mark. Strokes use currentColor, so
 * the surrounding tile sets the colour (and can transition it on hover).
 *
 * The viewBox is padded past the 0–64 drawing area to inset the letters inside
 * their tile; at the favicon's edge-to-edge proportions they read as cramped at
 * navbar size. Keep the paths in sync with src/app/icon.svg.
 */
export default function Monogram({ className = "" }: { className?: string }) {
    return (
        <svg
            viewBox="-6 -6 76 76"
            className={className}
            fill="none"
            stroke="currentColor"
            strokeWidth={5.5}
            strokeLinecap="butt"
            strokeLinejoin="miter"
            aria-hidden="true"
            focusable="false"
        >
            <path d="M8.5 45 13.5 19 18.5 45" />
            <path d="M10.2 37H16.8" />
            <path d="M37 24.5C37 19.8 27 18.6 27 25C27 29 30 30.3 32 31C34 31.7 37 33 37 37.5C37 43.9 27 42.7 27 38" />
            <path d="M45.5 19V45" />
            <path d="M55.5 19V45" />
            <path d="M45.5 32H55.5" />
        </svg>
    );
}
