import React, { useEffect, useRef } from 'react';
import Card from './Card';
import './Benefits.css';

const Benefits: React.FC = () => {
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

    const benefits = [
        {
            icon: '📊',
            title: 'Interactive Trading Workshops',
            description: 'Participate in live trading workshops where experienced traders demonstrate and explain trading strategies in real-time. Engage directly with experts through Q&A sessions, expanding your understanding of the trading world. These workshops are designed to provide hands-on experience and practical knowledge to help you become a skilled trader.'
        },
        {
            icon: '🎥',
            title: 'Video Course Series',
            description: 'Enroll in our comprehensive video courses which cover a variety of trading topics, from beginner concepts to advanced strategies. With engaging video content, you can learn at your own pace and revisit material anytime to reinforce your understanding. This format helps make complex trading concepts accessible and easy to comprehend.'
        },
        {
            icon: '🤝',
            title: 'Trader Networking Events',
            description: 'Attend virtual networking events to connect with fellow traders and industry professionals. These events provide an opportunity to exchange insights, discuss market trends, and share personal experiences. Building a network of trading peers enhances your learning journey and opens doors to collective growth and collaboration.'
        }
    ];

    return (
        <section id="benefits" className="section benefits" ref={sectionRef}>
            <div className="container">
                <div className="benefits-header scroll-animate">
                    <h2 className="text-center mb-xl">
                        When You <span className="gradient-text">Join Today</span>
                    </h2>
                    <p className="text-center text-muted mb-xl">
                        When you join TradeIT Solutions Residency Program today, you'll get access to our:
                    </p>
                </div>

                <div className="benefits-list">
                    {benefits.map((benefit, index) => (
                        <Card key={index} className={`benefit-card scroll-animate animate-delay-${(index + 1) * 100}`}>
                            <div className="benefit-header">
                                <div className="benefit-icon">{benefit.icon}</div>
                                <h3 className="benefit-title">{benefit.title}</h3>
                            </div>
                            <p className="benefit-description">{benefit.description}</p>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Benefits;
