'use client';

import ScrollReveal from './ScrollReveal';

export default function CTA() {
    return (
        <section className="section cta-section" id="contact">
            <div className="container">
                <ScrollReveal className="cta-content">
                    <span className="section-tag">Start Today</span>
                    <h2 className="section-title">
                        Ready To <span className="highlight">Transform?</span>
                    </h2>
                    <p className="section-subtitle">
                        Drop us a message and one of our coaches will get back to you within
                        24 hours with a personalized plan.
                    </p>
                    <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                        <input
                            type="text"
                            className="form-input"
                            placeholder="Your Name"
                            required
                        />
                        <input
                            type="email"
                            className="form-input"
                            placeholder="Email Address"
                            required
                        />
                        <input
                            type="tel"
                            className="form-input"
                            placeholder="Phone Number"
                        />
                        <select className="form-input" defaultValue="">
                            <option value="" disabled>
                                Select a Plan
                            </option>
                            <option value="basic">Basic — $29/mo</option>
                            <option value="pro">Pro — $59/mo</option>
                            <option value="elite">Elite — $99/mo</option>
                        </select>
                        <textarea
                            className="form-input full-width"
                            placeholder="Tell us about your fitness goals..."
                        ></textarea>
                        <div className="form-submit full-width">
                            <button
                                type="submit"
                                className="btn-primary"
                                style={{ width: '100%', justifyContent: 'center' }}
                            >
                                Send Message &rarr;
                            </button>
                        </div>
                    </form>
                </ScrollReveal>
            </div>
        </section>
    );
}
