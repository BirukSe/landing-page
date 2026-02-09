import React from 'react';
import Button from './Button';
import './Hero.css';

const Hero: React.FC = () => {
    return (
        <section id="hero" className="hero">
            <div className="hero-background"></div>
            <div className="container">
                <div className="hero-content">
                    <div className="hero-badge">
                        Accelerated Residency Program
                    </div>
                    <h1 className="hero-title">
                        Master the Art of <span className="gradient-text">Trading</span>
                    </h1>
                    <p className="hero-subtitle">
                        Real education for real traders. Join our community of learners and gain
                        <br />
                        practical skills through live workshops, expert mentorship, and advanced technology.
                    </p>
                    <div className="hero-cta">
                        <Button variant="primary" size="large">
                            Join the Program →
                        </Button>
                        <Button variant="outline" size="large">
                            Learn More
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
