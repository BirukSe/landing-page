import React from 'react';
import Button from './Button';
import './Hero.css';

const Hero: React.FC = () => {
    return (
        <section id="hero" className="hero">
            <div className="hero-background"></div>
            <div className="container">
                <div className="hero-content">
                    <div className="hero-logo">
                        <img src="/logo_trade.png" alt="TradeIT Solutions" />
                    </div>
                    <h1 className="hero-title">
                        Welcome to <span className="gradient-text">TradeIT Solutions</span>
                        <br />
                        Accelerated Residency
                    </h1>
                    <p className="hero-subtitle">
                        Sign in to check out my Mighty Network
                    </p>
                    <div className="hero-cta">
                        <Button variant="secondary" size="large">
                            Join
                        </Button>
                    </div>
                </div>
                <div className="scroll-indicator">
                    <div className="scroll-arrow"></div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
