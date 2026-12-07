import SEO from '../components/SEO';
import { whatsappLink } from '../data/whatsapp';
import './HowItWorks.css';

const steps = [
    {
        num: "01",
        title: "Tell Us Your Problem",
        desc: "Message us on WhatsApp or book a call. Describe what is taking your time or costing you customers, in plain words."
    },
    {
        num: "02",
        title: "We Recommend a Solution",
        desc: "We match the problem to the right AI product, and tell you what we need from you to get started."
    },
    {
        num: "03",
        title: "We Set It Up",
        desc: "We help you configure the product around your business, so you do not need an in-house tech team."
    },
    {
        num: "04",
        title: "Go Live & Improve",
        desc: "Start using it with your customers. We help you refine it as you learn what works."
    }
];

const HowItWorks = () => {
    return (
        <div className="container section-padding">
            <SEO
                title="How It Works"
                description="How Kartavya Technology helps small businesses in India adopt AI with minimal effort, from the first conversation to going live."
                canonical="/how-it-works"
            />
            <div className="steps-header">
                <h1 className="steps-title">How It Works</h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                    Adopting AI should not mean a long project. Four simple steps take you from a problem to a working solution.
                </p>
            </div>

            <div className="steps-grid">
                {steps.map((step) => (
                    <div key={step.num}>
                        <span className="step-num">{step.num}</span>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{step.title}</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>{step.desc}</p>
                    </div>
                ))}
            </div>

            <div className="cta-box">
                <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Not Sure Where to Start?</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                    Tell us about your business and we will suggest a first step.
                </p>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                    Talk to Us on WhatsApp
                </a>
            </div>
        </div>
    );
};

export default HowItWorks;
