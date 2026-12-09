import { Link } from 'react-router-dom';
import { whatsappLink } from '../data/whatsapp';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-grid">
                <div className="footer-brand">
                    <h3 style={{ fontSize: '1.25rem' }}>Kartavya Technology</h3>
                    <p className="footer-copy">AI-led digital transformation for small businesses in India.</p>
                    <p className="footer-copy">Kartavya Technology is the trade name of Inferex Pvt Ltd. &copy; {new Date().getFullYear()} Inferex Pvt Ltd. All rights reserved.</p>
                </div>
                <div className="footer-links">
                    <a href="https://linkedin.com/company/kartavyatech" target="_blank" rel="noopener noreferrer" className="footer-link">LinkedIn</a>
                    <a href="https://twitter.com/kartavyatech" target="_blank" rel="noopener noreferrer" className="footer-link">Twitter</a>
                    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="footer-link">WhatsApp</a>
                    <Link to="/contact" className="footer-link">Contact</Link>
                    <Link to="/terms-of-use" className="footer-link">Terms of Use</Link>
                    <Link to="/privacy" className="footer-link">Privacy Policy</Link>
                    <Link to="/data-deletion" className="footer-link">Data Deletion</Link>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
