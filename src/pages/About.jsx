import { FaLinkedin } from 'react-icons/fa';
import SEO from '../components/SEO';
import PartnerStrip from '../components/PartnerStrip';
import founderPhoto from '../assets/dharam4-small.png';
import './About.css';

const About = () => {
    return (
        <div className="container section-padding">
            <SEO
                title="About Us"
                description="Kartavya Technology, the trade name of Inferex Pvt Ltd, is a digital transformation company helping small businesses in India adopt AI with minimal effort."
                canonical="/about"
            />
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <h1 style={{
                    fontSize: 'clamp(2.5rem, 8vw, 3.5rem)',
                    marginBottom: '2rem',
                    letterSpacing: '-1px'
                }}>About Kartavya Technology</h1>
                <p style={{
                    fontSize: 'clamp(1.125rem, 3vw, 1.25rem)',
                    color: 'var(--text-secondary)',
                    lineHeight: '1.6',
                    marginBottom: '1.5rem'
                }}>
                    Kartavya Technology is the trade name of Inferex Pvt Ltd. We help small businesses in India adopt AI technology with minimal effort.
                </p>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '4rem', fontSize: '1.1rem' }}>
                    Most small businesses do not have an engineering team or months to spare. So we build AI products that are ready to use, in the channels their customers already know, such as phone calls and WhatsApp.
                </p>

                <h2 style={{ fontSize: 'clamp(1.75rem, 5vw, 2rem)', marginBottom: '1.5rem' }}>Our Vision</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem', fontSize: '1.1rem' }}>
                    Every small business in India should be able to put AI to work, whatever its size or technical know-how.
                </p>

                <h2 style={{ fontSize: 'clamp(1.75rem, 5vw, 2rem)', marginBottom: '1.5rem' }}>Our Founder</h2>
                <div className="founder-card">
                    <img className="founder-photo" src={founderPhoto} alt="Dharam Tiwari" />
                    <div>
                        <h3 className="founder-name">Dharam Tiwari</h3>
                        <p className="founder-role">Founder · AI Architect</p>
                        <p className="founder-bio">
                            Dharam is an AI architect based in Bengaluru, previously with Adani, Huawei, HP and Nokia, and an alumnus of Mumbai University.
                        </p>
                        <a
                            href="https://www.linkedin.com/in/dharamtiwari/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="founder-link"
                        >
                            <FaLinkedin aria-hidden="true" />
                            Connect on LinkedIn
                        </a>
                    </div>
                </div>

                <h2 style={{ fontSize: 'clamp(1.75rem, 5vw, 2rem)', marginBottom: '1.5rem' }}>The Team</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem', fontSize: '1.1rem' }}>
                    We are a team of senior technologists and product leaders with decades of experience building scalable platforms.
                </p>

                <div style={{ background: 'var(--bg-secondary)', padding: '2rem', borderLeft: '4px solid var(--accent-primary)' }}>
                    <p style={{ fontStyle: 'italic', fontSize: '1.25rem', color: 'var(--text-primary)' }}>
                        "AI should reduce a business owner's work, not add to it."
                    </p>
                </div>
            </div>
            <div style={{ marginTop: '4rem' }}>
                <PartnerStrip />
            </div>
        </div>
    );
};

export default About;
