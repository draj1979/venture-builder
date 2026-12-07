import { partners } from '../data/partners';
import './PartnerStrip.css';

const PartnerStrip = () => {
    return (
        <section className="partner-strip" aria-labelledby="partner-heading">
            <h2 id="partner-heading" className="partner-heading">In partnership with</h2>
            <ul className="partner-list">
                {partners.map((partner) => (
                    <li key={partner} className="partner-item">{partner}</li>
                ))}
            </ul>
        </section>
    );
};

export default PartnerStrip;
