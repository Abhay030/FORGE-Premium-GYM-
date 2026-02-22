import ScrollReveal from './ScrollReveal';

const plans = [
    {
        tier: 'Basic',
        price: 29,
        desc: 'Perfect for beginners starting their journey.',
        features: ['Full gym access', 'Locker & shower', '2 group classes / week', 'Fitness assessment'],
        featured: false,
    },
    {
        tier: 'Pro',
        price: 59,
        desc: 'For dedicated athletes who demand more.',
        features: ['Everything in Basic', 'Unlimited group classes', '1-on-1 session / month', 'Nutrition plan', 'Sauna access'],
        featured: true,
    },
    {
        tier: 'Elite',
        price: 99,
        desc: 'The ultimate experience — no limits.',
        features: ['Everything in Pro', 'Weekly 1-on-1 coaching', 'Priority booking', 'Recovery suite access', 'Guest passes (2/mo)'],
        featured: false,
    },
];

export default function Pricing() {
    return (
        <section className="section pricing-section" id="pricing">
            <div className="container">
                <ScrollReveal className="section-header">
                    <span className="section-tag">Membership Plans</span>
                    <h2 className="section-title">
                        Choose Your <span className="highlight">Plan</span>
                    </h2>
                    <p className="section-subtitle">
                        Invest in yourself. Every plan includes full gym access, locker
                        rooms, and a results guarantee.
                    </p>
                </ScrollReveal>
                <div className="pricing-grid">
                    {plans.map((plan) => (
                        <ScrollReveal
                            key={plan.tier}
                            className={`pricing-card${plan.featured ? ' featured' : ''}`}
                        >
                            {plan.featured && <span className="pricing-badge">Most Popular</span>}
                            <div className="pricing-tier">{plan.tier}</div>
                            <div className="pricing-amount">
                                <span className="currency">$</span>
                                {plan.price}
                                <span className="period">/mo</span>
                            </div>
                            <p className="pricing-desc">{plan.desc}</p>
                            <ul className="pricing-features">
                                {plan.features.map((f) => (
                                    <li key={f}>
                                        <span className="check">✓</span> {f}
                                    </li>
                                ))}
                            </ul>
                            <button className="pricing-btn">Get Started</button>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
