import React, { useState, useEffect } from 'react';
import Button from './Button';
import './Header.css';

const Header: React.FC = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setMobileMenuOpen(false);
        }
    };

    return (
        <header className={`header ${scrolled ? 'header-scrolled' : ''}`}>
            <div className="container">
                <nav className="nav">
                    <div className="nav-logo">
                        <img src="/logo_trade.png" alt="TradeIT Solutions" className="logo" />
                        <span className="brand-name">TradeIT Solutions</span>
                    </div>

                    <button
                        className="mobile-menu-toggle"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>

                    <div className={`nav-links ${mobileMenuOpen ? 'nav-links-open' : ''}`}>
                        <a className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('benefits'); }}>
                            Benefits
                        </a>
                        <a className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('features'); }}>
                            Features
                        </a>
                        <a className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }}>
                            Join
                        </a>
                        <Button variant="outline" size="medium" onClick={() => scrollToSection('hero')}>
                            Sign In
                        </Button>
                        <Button variant="primary" size="medium" onClick={() => scrollToSection('hero')}>
                            Join Now
                        </Button>
                    </div>
                </nav>
            </div>
        </header>
    );
};

export default Header;
