import Image from 'next/image';
import ScrollReveal from './ScrollReveal';

const trainers = [
    { name: 'Marcus Steel', role: 'Strength Coach', image: '/assets/trainer-1.png' },
    { name: 'Elena Voss', role: 'HIIT Specialist', image: '/assets/trainer-2.png' },
    { name: 'Kai Nakamura', role: 'Boxing Coach', image: '/assets/trainer-3.png' },
    { name: 'Sophia Reyes', role: 'Yoga Instructor', image: '/assets/trainer-4.png' },
];

export default function Trainers() {
    return (
        <section className="section" id="trainers">
            <div className="container">
                <ScrollReveal className="section-header">
                    <span className="section-tag">Meet The Team</span>
                    <h2 className="section-title">
                        Elite <span className="highlight">Trainers</span>
                    </h2>
                    <p className="section-subtitle">
                        Our trainers aren&apos;t just certified — they&apos;re proven athletes and
                        coaches who live and breathe fitness.
                    </p>
                </ScrollReveal>
                <div className="trainers-grid">
                    {trainers.map((t) => (
                        <ScrollReveal key={t.name} className="trainer-card">
                            <div className="trainer-image-wrapper">
                                <Image
                                    src={t.image}
                                    alt={t.name}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                    style={{ objectFit: 'cover' }}
                                />
                            </div>
                            <div className="trainer-overlay">
                                <h3 className="trainer-name">{t.name}</h3>
                                <p className="trainer-role">{t.role}</p>
                                <div className="trainer-socials">
                                    <a href="#" aria-label="Instagram">📷</a>
                                    <a href="#" aria-label="Twitter">🐦</a>
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
