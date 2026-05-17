'use client';

import { useEffect, useRef, RefObject } from 'react';

export function useScrollReveal(): RefObject<HTMLDivElement | null> {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const elements = container.querySelectorAll<HTMLElement>('[data-reveal]');

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const el = entry.target as HTMLElement;
                        const delay = parseInt(el.dataset.delay || '0', 10);
                        setTimeout(() => el.classList.add('revealed'), delay);
                        observer.unobserve(el);
                    }
                });
            },
            { threshold: 0.15 }
        );

        elements.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    return containerRef;
}
