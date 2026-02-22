'use client';

import { useEffect, useRef, useCallback, useState } from 'react';

const TOTAL_FRAMES = 160;

export default function useScrollAnimation() {
    const canvasRef = useRef(null);
    const heroRef = useRef(null);
    const imagesRef = useRef([]);
    const currentFrameRef = useRef(0);
    const heroContentRef = useRef(null);
    const scrollIndicatorRef = useRef(null);
    const [scrollProgress, setScrollProgress] = useState(0);

    const getFramePath = useCallback((index) => {
        const num = String(index + 1).padStart(3, '0');
        return `/assets/ezgif-frame-${num}.jpg`;
    }, []);

    const drawFrame = useCallback((index) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const images = imagesRef.current;
        if (!images[index] || !images[index].complete) return;

        const img = images[index];
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Cover-fit with downward offset so head is fully visible
        const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
        const w = img.width * scale;
        const h = img.height * scale;
        const x = (canvas.width - w) / 2;
        const y = (canvas.height - h) / 2 + (h * 0.08); // shift down 8%

        ctx.drawImage(img, x, y, w, h);
    }, []);

    const resizeCanvas = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        drawFrame(currentFrameRef.current);
    }, [drawFrame]);

    useEffect(() => {
        const images = imagesRef.current;
        let loadedCount = 0;

        for (let i = 0; i < TOTAL_FRAMES; i++) {
            const img = new Image();
            img.src = getFramePath(i);
            img.onload = () => {
                loadedCount++;
                if (loadedCount === 1) {
                    resizeCanvas();
                }
            };
            images[i] = img;
        }

        resizeCanvas();

        const handleScroll = () => {
            const hero = heroRef.current;
            if (!hero) return;

            const heroRect = hero.getBoundingClientRect();
            const heroTop = -heroRect.top;
            const scrollableHeight = hero.offsetHeight - window.innerHeight;

            if (heroTop < 0 || heroTop > scrollableHeight) return;

            const progress = heroTop / scrollableHeight;
            setScrollProgress(progress);

            const frameIndex = Math.min(
                Math.floor(progress * TOTAL_FRAMES),
                TOTAL_FRAMES - 1
            );

            if (frameIndex !== currentFrameRef.current) {
                currentFrameRef.current = frameIndex;
                requestAnimationFrame(() => drawFrame(frameIndex));
            }

            // Fade out hero content
            if (heroContentRef.current) {
                const fadeProgress = Math.min(progress * 4, 1);
                heroContentRef.current.style.opacity = 1 - fadeProgress;
                heroContentRef.current.style.transform = `translateY(calc(-50% - ${fadeProgress * 60}px))`;
            }
            if (scrollIndicatorRef.current) {
                scrollIndicatorRef.current.style.opacity = 1 - Math.min(progress * 6, 1);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', resizeCanvas);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', resizeCanvas);
        };
    }, [getFramePath, drawFrame, resizeCanvas]);

    return { canvasRef, heroRef, heroContentRef, scrollIndicatorRef, scrollProgress };
}
