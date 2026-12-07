import { partners } from '../data/partners';
import './PartnerStrip.css';

const PartnerStrip = () => {
    return (
        <section className="partner-strip" aria-labelledby="partner-heading">
            <h2 id="partner-heading" className="partner-heading">
                We are proud partners of Anthropic, OpenAI, Meta and more
            </h2>
            <p className="partner-intro">
                Our partners provide leading AI, cloud and communication technology. Our job is to turn it
                into simple, practical solutions for our business partners across India.
            </p>
            <ul className="partner-list">
                {partners.map(({ name, Logo, technology, benefit }) => (
                    <li key={name} className="partner-item">
                        <h3 className="partner-name">
                            {Logo ? (
                                <Logo className="partner-logo" aria-hidden="true" />
                            ) : (
                                <span className="partner-initial" aria-hidden="true">{name[0]}</span>
                            )}
                            {name}
                        </h3>
                        <p className="partner-technology">{technology}</p>
                        <p className="partner-benefit">{benefit}</p>
                    </li>
                ))}
            </ul>
            <div className="partner-outcome">
                <h3>What this means for your business</h3>
                <ul>
                    <li><strong>The right technology for the job.</strong> We are not tied to one provider, so we can match each task to the technology that suits it on quality, speed and cost.</li>
                    <li><strong>Room to keep improving.</strong> As better models arrive, we can test them and upgrade our products where they help.</li>
                    <li><strong>No AI expertise needed.</strong> We handle the models, integration and setup. You focus on your customers.</li>
                </ul>
            </div>
        </section>
    );
};

export default PartnerStrip;
