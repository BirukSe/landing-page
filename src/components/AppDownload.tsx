import React, { useEffect, useRef } from 'react';
import Card from './Card';
import Button from './Button';
import './AppDownload.css';

const AppDownload: React.FC = () => {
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
        <section id="app-download" className="section app-download" ref={sectionRef}>
            <div className="container">
                <Card className="app-download-card scroll-animate" hover={false}>
                    <div className="app-download-content">
                        <div className="app-download-text">
                            <h2 className="mb-md">
                                Keep up with <span className="gradient-text">TradeIT Solutions</span>
                                <br />
                                Accelerated Residency on the go.
                            </h2>
                            <h3 className="mb-lg">Download the App</h3>
                            <div className="app-badges">
                                <a href="#" className="app-badge" aria-label="Download on Google Play">
                                    <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Get it on Google Play" />
                                </a>
                                <a href="#" className="app-badge" aria-label="Download on App Store">
                                    <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="Download on the App Store" />
                                </a>
                            </div>
                            <div className="powered-by">
                                <span>Powered by</span>
                                <strong>Mighty</strong>
                            </div>
                        </div>
                        <div className="app-download-qr">
                            <div className="qr-code">
                                <div className="qr-placeholder">
                                    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                                        <rect x="0" y="0" width="100" height="100" fill="white" />
                                        <rect x="10" y="10" width="15" height="15" fill="black" />
                                        <rect x="75" y="10" width="15" height="15" fill="black" />
                                        <rect x="10" y="75" width="15" height="15" fill="black" />
                                        <rect x="30" y="30" width="5" height="5" fill="black" />
                                        <rect x="40" y="30" width="5" height="5" fill="black" />
                                        <rect x="50" y="30" width="5" height="5" fill="black" />
                                        <rect x="60" y="30" width="5" height="5" fill="black" />
                                        <rect x="30" y="40" width="5" height="5" fill="black" />
                                        <rect x="50" y="40" width="5" height="5" fill="black" />
                                        <rect x="30" y="50" width="5" height="5" fill="black" />
                                        <rect x="40" y="50" width="5" height="5" fill="black" />
                                        <rect x="60" y="50" width="5" height="5" fill="black" />
                                        <rect x="30" y="60" width="5" height="5" fill="black" />
                                        <rect x="50" y="60" width="5" height="5" fill="black" />
                                        <rect x="60" y="60" width="5" height="5" fill="black" />
                                    </svg>
                                </div>
                                <p className="qr-text">Scan it with your phone</p>
                            </div>
                        </div>
                    </div>
                    <div className="app-download-cta">
                        <Button variant="primary" size="large">
                            Join the Community
                        </Button>
                    </div>
                </Card>
            </div>
        </section>
    );
};

export default AppDownload;
