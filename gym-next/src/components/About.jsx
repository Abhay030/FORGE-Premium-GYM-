'use client';

import ScrollReveal from './ScrollReveal';
import useCounter from '@/hooks/useCounter';

function StatItem({ target, suffix, label }) {
    const { ref, display } = useCounter(target, suffix);
    return (
        <div className="stat-item" ref={ref}>
            <div className="stat-number">{display}</div>
            <div className="stat-label">{label}</div>
        </div>
    );
}

export default function About() {
    return (
        <section className="section" id="about">
            <div className="container">
                <div className="about-grid">
                    <ScrollReveal className="about-content">
                        <span className="section-tag">Who We Are</span>
                        <h2 className="section-title">
                            More Than A <span className="highlight">Gym</span>
                        </h2>
                        <p className="about-text">
                            At FORGE, we believe in the relentless pursuit of greatness. Our
                            state-of-the-art facility combines premium equipment, expert
                            coaching, and a community that pushes boundaries every single day.
                        </p>
                        <p className="about-text">
                            Whether you&apos;re a competitive athlete or just beginning your fitness
                            journey, our tailored programs and world-class trainers will help
                            you surpass every limit you thought you had.
                        </p>
                        <div className="about-stats">
                            <StatItem target={5000} suffix="+" label="Members" />
                            <StatItem target={25} suffix="+" label="Expert Trainers" />
                            <StatItem target={12} suffix="" label="Years Strong" />
                            <StatItem target={50} suffix="+" label="Programs" />
                        </div>
                    </ScrollReveal>
                    <ScrollReveal className="about-image-wrapper">
                        <img
                            src="/assets/ezgif-frame-003.jpg"
                            alt="Athlete posing in dark gym"
                            className="about-image"
                        />
                        <div className="about-image-accent"></div>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
}
