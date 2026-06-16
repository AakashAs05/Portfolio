"use client";

import { useEffect, useState, RefObject } from "react";

export function useInView(ref: RefObject<HTMLElement | null>, threshold = 0.1) {
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                }
            },
            { threshold }
        );

        observer.observe(element);
        return () => observer.disconnect();
    }, [ref, threshold]);

    return inView;
}
