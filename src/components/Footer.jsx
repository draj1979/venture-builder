import { Link } from 'react-router-dom';
import { whatsappLink } from '../data/whatsapp';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <h3 className="footer-title">Kartavya Technology</h3>
                        <p className="footer-copy">AI-led digital transformation for small businesses in India.</p>
                    </div>

                    <nav className="footer-col" aria-label="Company">
                        <h4 className="footer-heading">Company</h4>
                        <Link to="/solutions" className="footer-link">Solutions</Link>
                        <Link to="/how-it-works" className="footer-link">How It Works</Link>
                        <Link to="/affiliates" className="footer-link">Affiliate Program</Link>
                        <Link to="/about" className="footer-link">About</Link>
                        <Link to="/contact" className="footer-link">Contact</Link>
                    </nav>

                    <nav className="footer-col" aria-label="Legal">
                        <h4 className="footer-heading">Legal</h4>
                        <Link to="/terms-of-use" className="footer-link">Terms of Use</Link>
                        <Link to="/privacy" className="footer-link">Privacy Policy</Link>
                        <Link to="/data-deletion" className="footer-link">Data Deletion</Link>
                    </nav>

                    <div className="footer-col">
                        <h4 className="footer-heading">Connect</h4>
                        <a href="https://linkedin.com/company/kartavyatech" target="_blank" rel="noopener noreferrer" className="footer-link">LinkedIn</a>
                        <a href="https://twitter.com/kartavyatech" target="_blank" rel="noopener noreferrer" className="footer-link">Twitter</a>
                        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="footer-link">WhatsApp</a>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p className="footer-copy">&copy; {new Date().getFullYear()} Inferex Pvt Ltd. All rights reserved.</p>
                    <p className="footer-copy">Kartavya Technology is the trade name of Inferex Pvt Ltd.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
