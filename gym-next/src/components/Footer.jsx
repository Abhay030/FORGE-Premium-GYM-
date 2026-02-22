export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <div className="nav-logo">
                            FORGE<span className="logo-accent">.</span>
                        </div>
                        <p>
                            Premium fitness club dedicated to forging champions — in the gym
                            and in life. Join our community of 5,000+ athletes today.
                        </p>
                        <div className="footer-socials">
                            <a href="#" aria-label="Facebook">📘</a>
                            <a href="#" aria-label="Instagram">📷</a>
                            <a href="#" aria-label="Twitter">🐦</a>
                            <a href="#" aria-label="YouTube">📺</a>
                        </div>
                    </div>
                    <div className="footer-col">
                        <h4>Quick Links</h4>
                        <a href="#about">About Us</a>
                        <a href="#programs">Programs</a>
                        <a href="#trainers">Trainers</a>
                        <a href="#pricing">Pricing</a>
                        <a href="#testimonials">Testimonials</a>
                    </div>
                    <div className="footer-col">
                        <h4>Programs</h4>
                        <a href="#">Strength Training</a>
                        <a href="#">HIIT &amp; Cardio</a>
                        <a href="#">Boxing &amp; MMA</a>
                        <a href="#">Yoga &amp; Recovery</a>
                    </div>
                    <div className="footer-col">
                        <h4>Contact</h4>
                        <a href="#">123 Iron Street, NY 10001</a>
                        <a href="mailto:info@forgegym.com">info@forgegym.com</a>
                        <a href="tel:+1234567890">+1 (234) 567-890</a>
                        <a href="#">Mon–Sat: 5am – 11pm</a>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2026 FORGE Fitness. All rights reserved.</p>
                    <div className="footer-bottom-links">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
