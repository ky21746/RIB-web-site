'use client';

import { useState, useEffect } from 'react';

export function useScroll() {
    const [scrollProgress, setScrollProgress] = useState(0);
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight;
            const scrollTop = window.scrollY;

            // Calculate scroll progress (0 to 1)
            const maxScroll = documentHeight - windowHeight;
            const progress = maxScroll > 0 ? scrollTop / maxScroll : 0;

            setScrollProgress(Math.min(Math.max(progress, 0), 1));
            setScrollY(scrollTop);
        };

        // Initial call
        handleScroll();

        // Add scroll listener with passive flag for better performance
        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return { scrollProgress, scrollY };
}
