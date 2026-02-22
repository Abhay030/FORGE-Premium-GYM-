'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

export default function useCounter(target, suffix = '', duration = 2000) {
    const ref = useRef(null);
    const [display, setDisplay] = useState('0' + suffix);
    const hasAnimated = useRef(false);

    const animate = useCallback(() => {
        const start = performance.now();

        function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out quad
            const eased = 1 - (1 - progress) * (1 - progress);
            const value = Math.floor(eased * target);
            setDisplay(value + suffix);

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                setDisplay(target + suffix);
            }
        }

        requestAnimationFrame(update);
    }, [target, suffix, duration]);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && !hasAnimated.current) {
                        hasAnimated.current = true;
                        animate();
                    }
                });
            },
            { threshold: 0.5 }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [animate]);

    return { ref, display };
}
