import React, { useEffect, useRef } from 'react';
import Card from './Card';
import './Results.css';

const Results: React.FC = () => {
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

    const results = [
        {
            icon: '👥',
            title: 'Expert Guidance',
            description: 'Connect with experienced traders who will provide personalized guidance and insights tailored to your learning journey.'
        },
        {
            icon: '🎯',
            title: 'Interactive Workshops',
            description: 'Gain access to interactive workshops where you can practice trading techniques in a supportive environment.'
        },
        {
            icon: '🌐',
            title: 'Expand Your Network',
            description: 'Expand your network by collaborating with fellow learners who share your passion for understanding the trading world.'
        }
    ];

    return (
        <section id="results" className="section results" ref={sectionRef}>
            <div className="container">
                <div className="results-header scroll-animate">
                    <h2 className="text-center mb-lg">
                        The <span className="gradient-text">Results</span> You'll Get
                    </h2>
                    <p className="text-center text-muted mb-xl">
                        Our community, courses, and memberships are pretty special. We're focused on the ways it
                        will make a huge difference in your life.
                    </p>
                    <p className="text-center mb-xl">
                        Here are a few of the things you'll be able to do as a member of TradeIT Solutions Residency Program:
                    </p>
                </div>

                <div className="results-grid">
                    {results.map((result, index) => (
                        <Card key={index} className={`result-card scroll-animate animate-delay-${(index + 1) * 100}`}>
                            <div className="result-icon">{result.icon}</div>
                            <h3 className="result-title">{result.title}</h3>
                            <p className="result-description">{result.description}</p>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Results;
