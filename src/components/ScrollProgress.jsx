"use client";

import { useEffect, useState } from 'react';

export default function ScrollProgress() {
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const calculateScrollProgress = () => {
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight;
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const trackLength = documentHeight - windowHeight;
            const progress = (scrollTop / trackLength) * 100;
            setScrollProgress(progress);
        };

        window.addEventListener('scroll', calculateScrollProgress);
        calculateScrollProgress();

        return () => {
            window.removeEventListener('scroll', calculateScrollProgress);
        };
    }, []);

    return (
        <div
            className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#12A2FB] to-[#0E8BD9] z-50 transition-all duration-150"
            style={{
                width: `${scrollProgress}%`,
                transformOrigin: 'left',
            }}
        />
    );
}
