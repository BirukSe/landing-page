import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <span>Powered by</span>
                        <strong>Mighty</strong>
                    </div>
                    <div className="footer-links">
                        <a href="#" className="footer-link">Mighty Terms of Use</a>
                        <span className="footer-divider">|</span>
                        <a href="#" className="footer-link">Mighty Privacy Policy</a>
                    </div>
                </div>
                <div className="footer-copyright">
                    <p>&copy; {new Date().getFullYear()} TradeIT Solutions. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
