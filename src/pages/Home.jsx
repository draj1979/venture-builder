import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import PartnerStrip from '../components/PartnerStrip';
import SEO from '../components/SEO';
import FadeIn from '../components/FadeIn';
import AgentArchitectureGraphic from '../components/AgentArchitectureGraphic';
import { whatsappLink } from '../data/whatsapp';
import './Home.css';

const Home = () => {
    const featured = products.slice(0, 4);

    return (
        <div className="container">
            <SEO
                title="AI Digital Transformation for Small Businesses"
                description="Kartavya Technology is a digital transformation company that helps small businesses in India adopt AI with minimal effort."
                canonical="/"
            />
            <section className="hero-wrapper bg-grid">
                <FadeIn className="hero-copy">
                    <p className="eyebrow">Digital Transformation with AI</p>
                    <h1 className="hero-headline">
                        AI for India's Small Businesses, <span style={{ color: 'var(--accent-primary)' }}>Without the Effort</span>.
                    </h1>
                    <p className="hero-subline">
                        Kartavya Technology is a digital transformation company. We help small businesses answer customers,
                        win sales, build their brand and stay compliant with ready-to-use AI products.
                    </p>
                    <div className="hero-cta-group">
                        <Link to="/solutions" className="btn btn-primary">Explore Solutions</Link>
                        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-outline">Talk to Us on WhatsApp</a>
                    </div>
                </FadeIn>
                <FadeIn delay={150} className="hero-graphic">
                    <AgentArchitectureGraphic />
                </FadeIn>
            </section>

            <section className="section-padding">
                <div className="section-header">
                    <div>
                        <h2 className="section-title">Ready-to-Use AI Products</h2>
                        <p style={{ color: 'var(--text-secondary)' }}>Pick the problem you want solved first.</p>
                    </div>
                    <Link to="/solutions" className="btn btn-outline">View All {products.length} Solutions</Link>
                </div>

                <div className="grid-cols-2">
                    {featured.map((product) => (
                        <ProductCard key={product.name} {...product} />
                    ))}
                </div>
            </section>

            <PartnerStrip />

            <section className="section-padding manifesto-section">
                <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>No Tech Team Required.</h2>
                <p className="manifesto-text">
                    You know your business. We know AI. Tell us where your time goes, and we will set up
                    the right product so you can get back to running the business.
                </p>
                <Link to="/how-it-works" className="manifesto-link">
                    See how it works
                </Link>
            </section>
        </div>
    );
};

export default Home;
