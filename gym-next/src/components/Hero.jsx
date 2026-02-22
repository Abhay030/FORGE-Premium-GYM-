'use client';

import useScrollAnimation from '@/hooks/useScrollAnimation';

// Scroll-triggered text overlays that appear and disappear at different progress points
const scrollOverlays = [
    { text: 'DISCIPLINE', sub: 'Is the bridge between goals and accomplishment', start: 0.18, end: 0.32, position: 'left' },
    { text: '5,000+', sub: 'Athletes forged', start: 0.35, end: 0.50, position: 'right' },
    { text: 'RELENTLESS', sub: 'Every rep. Every set. Every day.', start: 0.52, end: 0.67, position: 'left' },
    { text: 'NO LIMITS', sub: 'Push beyond what you thought was possible', start: 0.70, end: 0.85, position: 'right' },
];

function getOverlayStyle(overlay, progress) {
    const { start, end, position } = overlay;
    const mid = (start + end) / 2;
    const fadeInDuration = (mid - start);
    const fadeOutDuration = (end - mid);

    let opacity = 0;
    let translateY = 40;
    let translateX = position === 'left' ? -30 : 30;

    if (progress >= start && progress <= end) {
        if (progress < mid) {
            // Fade in
            const t = (progress - start) / fadeInDuration;
            opacity = t;
            translateY = 40 * (1 - t);
            translateX = (position === 'left' ? -30 : 30) * (1 - t);
        } else {
            // Fade out
            const t = (progress - mid) / fadeOutDuration;
            opacity = 1 - t;
            translateY = -30 * t;
            translateX = (position === 'left' ? 30 : -30) * t;
        }
    }

    return {
        opacity,
        transform: `translate(${translateX}px, ${translateY}px)`,
        transition: 'none',
        pointerEvents: 'none',
    };
}

// Progress bar component
function ScrollProgressBar({ progress }) {
    const visible = progress > 0.05 && progress < 0.95;
    return (
        <div className="hero-progress-bar" style={{ opacity: visible ? 1 : 0 }}>
            <div className="hero-progress-fill" style={{ height: `${progress * 100}%` }}></div>
        </div>
    );
}

// Frame counter
function FrameCounter({ progress }) {
    const frame = Math.min(Math.floor(progress * 160), 159) + 1;
    const visible = progress > 0.05 && progress < 0.95;
    return (
        <div className="hero-frame-counter" style={{ opacity: visible ? 0.5 : 0 }}>
            <span className="frame-num">{String(frame).padStart(3, '0')}</span>
            <span className="frame-sep">/</span>
            <span className="frame-total">160</span>
        </div>
    );
}

export default function Hero() {
    const { canvasRef, heroRef, heroContentRef, scrollIndicatorRef, scrollProgress } = useScrollAnimation();

    return (
        <section className="hero" id="hero" ref={heroRef}>
            <div className="hero-canvas-wrapper">
                <canvas ref={canvasRef} className="hero-canvas"></canvas>
                <div className="hero-overlay"></div>

                <div className="hero-content" ref={heroContentRef}>
                    <p className="hero-tag">Premium Fitness Experience</p>
                    <h1 className="hero-title">
                        <span className="hero-word hero-word-1">FORGE</span>
                        <span className="hero-word hero-word-2">YOUR</span>
                        <span className="hero-highlight hero-word hero-word-3">LEGACY</span>
                    </h1>
                    <p className="hero-subtitle">
                        Transform your body and mind with world-class trainers, cutting-edge
                        equipment, and an unrelenting community.
                    </p>
                    <div className="hero-buttons">
                        <a href="#pricing" className="btn-primary">
                            Start Today &rarr;
                        </a>
                        <a href="#programs" className="btn-secondary">
                            Explore Programs
                        </a>
                    </div>
                </div>

                {/* Scroll-triggered text overlays */}
                {scrollOverlays.map((overlay) => (
                    <div
                        key={overlay.text}
                        className={`hero-scroll-overlay hero-scroll-overlay--${overlay.position}`}
                        style={getOverlayStyle(overlay, scrollProgress)}
                    >
                        <span className="hero-scroll-overlay__text">{overlay.text}</span>
                        <span className="hero-scroll-overlay__sub">{overlay.sub}</span>
                    </div>
                ))}

                {/* Progress bar */}
                <ScrollProgressBar progress={scrollProgress} />

                {/* Frame counter */}
                <FrameCounter progress={scrollProgress} />

                <div className="hero-scroll-indicator" ref={scrollIndicatorRef}>
                    <span>Scroll</span>
                    <div className="scroll-line"></div>
                </div>

                <div className="hero-vertical-text">
                     NO EXCUSES // PREMIUM FITNESS
                </div>
            </div>
        </section>
    );
}
