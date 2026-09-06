const items = [
    "Python",
    "FastAPI",
    "LangGraph",
    "FAISS",
    "Retrieval-Augmented Generation",
    "Pydantic",
    "Docker",
    "Streamlit",
    "SQL",
    "AWS",
    "Pandas",
    "Gemini",
    "Data Storytelling",
];

function Track() {
    return (
        <div className="marquee__track" aria-hidden="true">
            {items.map((item, i) => (
                <span key={`${item}-${i}`} className="flex shrink-0 items-center gap-10">
                    <span className="eyebrow whitespace-nowrap text-chalk/85">{item}</span>
                    <span className="h-1 w-1 shrink-0 rounded-full bg-accent" />
                </span>
            ))}
        </div>
    );
}

export default function Marquee() {
    return (
        <div className="relative border-y border-line-dark bg-void py-4">
            <div className="marquee">
                <Track />
                <Track />
            </div>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-[linear-gradient(90deg,#08090a,transparent)]" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-[linear-gradient(270deg,#08090a,transparent)]" />
        </div>
    );
}
