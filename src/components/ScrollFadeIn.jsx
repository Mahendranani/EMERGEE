"use client";

import { useEffect, useRef, useState } from 'react';

export default function ScrollFadeIn({ children, delay = 0, direction = 'up', className = '' }) {
    const [isVisible, setIsVisible] = useState(false);
    const elementRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            }
        );

        if (elementRef.current) {
            observer.observe(elementRef.current);
        }

        return () => {
            if (elementRef.current) {
                observer.unobserve(elementRef.current);
            }
        };
    }, []);

    const getAnimationClass = () => {
        switch (direction) {
            case 'left':
                return 'animate-slideInLeft';
            case 'right':
                return 'animate-slideInRight';
            case 'up':
            default:
                return 'animate-fadeInUp';
        }
    };

    return (
        <div
            ref={elementRef}
            className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0 translate-x-0' : 'opacity-0 ' +
                    (direction === 'up' ? 'translate-y-10' : direction === 'left' ? '-translate-x-10' : 'translate-x-10')
                } ${className}`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
}
