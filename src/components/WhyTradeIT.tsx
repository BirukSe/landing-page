import React, { useEffect, useRef } from 'react';
import './WhyTradeIT.css';

const WhyTradeIT: React.FC = () => {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            },
            { threshold: 0.1 }
        );

        const elements = sectionRef.current?.querySelectorAll('.scroll-animate');
        elements?.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    return (
        <section id="why-tradeit" className="section why-tradeit" ref={sectionRef}>
            <div className="container">
                <div className="why-content scroll-animate">
                    <h2 className="text-center mb-lg">
                        Why <span className="gradient-text">TradeIT Solutions</span> Residency Program?
                    </h2>
                    <p className="lead-text">
                        TradeIT Solutions is a solutions-oriented educational company focused on teaching individuals
                        the knowledge surrounding the trading world. We bring <span className="highlight">real education</span> to <span className="highlight">real people</span> to
                        create <span className="highlight">real traders</span> through live interaction and advanced technology. Our mission is to
                        demystify the world of trading, making it <span className="highlight">accessible</span>, <span className="highlight">engaging</span>, and <span className="highlight">actionable</span> for all.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default WhyTradeIT;
