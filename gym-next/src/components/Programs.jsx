import ScrollReveal from './ScrollReveal';

const programs = [
    {
        icon: '💪',
        name: 'Strength Training',
        desc: 'Build raw power and lean muscle with periodized programs crafted by championship-level coaches.',
    },
    {
        icon: '🔥',
        name: 'HIIT & Cardio',
        desc: 'Torch calories and boost endurance with high-intensity interval training that keeps your metabolism elevated.',
    },
    {
        icon: '🥊',
        name: 'Boxing & MMA',
        desc: 'Develop discipline, agility, and knockout power with combat sports training led by professional fighters.',
    },
    {
        icon: '🧘',
        name: 'Yoga & Recovery',
        desc: 'Restore your body and sharpen your mind with guided yoga sessions focused on flexibility and mental clarity.',
    },
];

export default function Programs() {
    return (
        <section className="section programs-section" id="programs">
            <div className="container">
                <ScrollReveal className="section-header">
                    <span className="section-tag">What We Offer</span>
                    <h2 className="section-title">
                        Our <span className="highlight">Programs</span>
                    </h2>
                    <p className="section-subtitle">
                        From high-intensity training to restorative yoga, every program is
                        designed by experts to deliver real results.
                    </p>
                </ScrollReveal>
                <div className="programs-grid">
                    {programs.map((p) => (
                        <ScrollReveal key={p.name} className="program-card">
                            <div className="program-icon">{p.icon}</div>
                            <h3 className="program-name">{p.name}</h3>
                            <p className="program-desc">{p.desc}</p>
                            <a href="#contact" className="program-link">
                                Learn More &rarr;
                            </a>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
