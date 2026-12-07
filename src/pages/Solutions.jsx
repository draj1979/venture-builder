import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import SEO from '../components/SEO';

const Solutions = () => {
    return (
        <div className="container section-padding">
            <SEO
                title="AI Solutions"
                description="AI products from Kartavya Technology for sales, customer support, social media, DPDP compliance, housing societies, schools, investing and health."
                canonical="/solutions"
            />
            <div style={{ maxWidth: '600px', marginBottom: '4rem' }}>
                <h1 style={{
                    fontSize: 'clamp(2.5rem, 8vw, 3.5rem)',
                    marginBottom: '1rem',
                    letterSpacing: '-1px'
                }}>Solutions</h1>
                <p style={{
                    fontSize: '1.25rem',
                    color: 'var(--text-secondary)',
                    lineHeight: '1.6'
                }}>
                    AI products we have built for businesses, communities and individuals in India.
                </p>
            </div>

            <div className="grid-cols-3">
                {products.map((product) => (
                    <ProductCard key={product.name} {...product} />
                ))}
            </div>
        </div>
    );
};

export default Solutions;
