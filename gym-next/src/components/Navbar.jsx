'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 80);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = useCallback((e, href) => {
        e.preventDefault();
        setMenuOpen(false);
        const target = document.querySelector(href);
        if (target) {
            const offset = 80;
            const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    }, []);

    return (
        <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
            <div className="container">
                <a href="#hero" className="nav-logo" onClick={(e) => handleNavClick(e, '#hero')}>
                    FORGE<span className="logo-accent">.</span>
                </a>
                <div className={`nav-links${menuOpen ? ' open' : ''}`}>
                    <a href="#about" onClick={(e) => handleNavClick(e, '#about')}>About</a>
                    <a href="#programs" onClick={(e) => handleNavClick(e, '#programs')}>Programs</a>
                    <a href="#trainers" onClick={(e) => handleNavClick(e, '#trainers')}>Trainers</a>
                    <a href="#pricing" onClick={(e) => handleNavClick(e, '#pricing')}>Pricing</a>
                    <a href="#testimonials" onClick={(e) => handleNavClick(e, '#testimonials')}>Reviews</a>
                    <a href="#contact" className="nav-cta" onClick={(e) => handleNavClick(e, '#contact')}>Join Now</a>
                </div>
                <button
                    className={`nav-hamburger${menuOpen ? ' active' : ''}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </nav>
    );
}
