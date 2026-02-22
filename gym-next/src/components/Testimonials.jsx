'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import ScrollReveal from './ScrollReveal';

const testimonials = [
    {
        text: "FORGE completely changed my approach to fitness. The trainers pushed me beyond what I thought possible. I've lost 30lbs and gained a confidence I never knew I had.",
        name: 'James Mitchell',
        initials: 'JM',
        duration: 'Member for 2 years',
    },
    {
        text: "The community here is unreal. Everyone motivates each other. The boxing program is world-class — I've competed in two amateur fights since joining.",
        name: 'Aisha Rodriguez',
        initials: 'AR',
        duration: 'Member for 1 year',
    },
    {
        text: "As a former college athlete, I needed a gym that matched my intensity. FORGE delivers. The equipment, the coaching, the vibe — it's on another level entirely.",
        name: 'Derek Kim',
        initials: 'DK',
        duration: 'Member for 3 years',
    },
];

export default function Testimonials() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const autoRotateRef = useRef(null);
    const wrapperRef = useRef(null);
    const totalSlides = testimonials.length;

    const goToSlide = useCallback(
        (index) => {
            let next = index;
            if (next < 0) next = totalSlides - 1;
            if (next >= totalSlides) next = 0;
            setCurrentSlide(next);
        },
        [totalSlides]
    );

    // Auto-rotate
    const startAutoRotate = useCallback(() => {
        autoRotateRef.current = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % totalSlides);
        }, 5000);
    }, [totalSlides]);

    const stopAutoRotate = useCallback(() => {
        if (autoRotateRef.current) {
            clearInterval(autoRotateRef.current);
            autoRotateRef.current = null;
        }
    }, []);

    useEffect(() => {
        startAutoRotate();
        return () => stopAutoRotate();
    }, [startAutoRotate, stopAutoRotate]);

    return (
        <section className="section" id="testimonials">
            <div className="container">
                <ScrollReveal className="section-header">
                    <span className="section-tag">Testimonials</span>
                    <h2 className="section-title">
                        What Members <span className="highlight">Say</span>
                    </h2>
                    <p className="section-subtitle">
                        Real stories from real people who transformed their lives at FORGE.
                    </p>
                </ScrollReveal>
                <ScrollReveal>
                    <div
                        className="testimonials-wrapper"
                        ref={wrapperRef}
                        onMouseEnter={stopAutoRotate}
                        onMouseLeave={startAutoRotate}
                    >
                        <div
                            className="testimonials-track"
                            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                        >
                            {testimonials.map((t) => (
                                <div className="testimonial-slide" key={t.initials}>
                                    <div className="testimonial-card">
                                        <div className="testimonial-stars">★★★★★</div>
                                        <p className="testimonial-text">{t.text}</p>
                                        <div className="testimonial-author">
                                            <div className="testimonial-avatar">{t.initials}</div>
                                            <div className="testimonial-info">
                                                <h4>{t.name}</h4>
                                                <p>{t.duration}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="testimonials-nav">
                            <button
                                className="testimonial-btn testimonial-prev"
                                aria-label="Previous testimonial"
                                onClick={() => goToSlide(currentSlide - 1)}
                            >
                                &#8592;
                            </button>
                            <div className="testimonials-dots">
                                {testimonials.map((_, i) => (
                                    <button
                                        key={i}
                                        className={`dot${i === currentSlide ? ' active' : ''}`}
                                        onClick={() => goToSlide(i)}
                                        aria-label={`Go to testimonial ${i + 1}`}
                                    />
                                ))}
                            </div>
                            <button
                                className="testimonial-btn testimonial-next"
                                aria-label="Next testimonial"
                                onClick={() => goToSlide(currentSlide + 1)}
                            >
                                &#8594;
                            </button>
                        </div>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
}
