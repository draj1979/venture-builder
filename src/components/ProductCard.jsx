import { whatsappLink } from '../data/whatsapp';
import './ProductCard.css';

// eslint-disable-next-line react/prop-types
const ProductCard = ({ name, category, problem, description, url }) => {
    const href = url || whatsappLink(`Hi Kartavya Technology — I'd like to know more about ${name}.`);

    return (
        <a
            className="card-wrapper"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
        >
            <div className="card-header">
                <h3 className="card-title">{name}</h3>
                <span className="card-badge">{category}</span>
            </div>
            <div className="card-body">
                <p className="card-info">
                    <span className="card-label">Problem:</span> {problem}
                </p>
                <p className="card-description">
                    {description}
                </p>
            </div>
            <span className="card-cta">{url ? 'Visit website' : 'Enquire on WhatsApp'} →</span>
        </a>
    );
};

export default ProductCard;
