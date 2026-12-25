import { FaPhone, FaWhatsapp } from 'react-icons/fa';
import SEO from '../components/SEO';
import { WHATSAPP_DISPLAY_NUMBER, whatsappLink } from '../data/whatsapp';
import './Affiliates.css';

const CALL_NUMBER = '080-64345206';

const benefits = [
    {
        title: 'Recurring Commission',
        desc: "Earn 10% of the revenue from every customer you bring, every month the customer stays active, not just on the first sale."
    },
    {
        title: 'No Investment, No Targets',
        desc: "Joining is free. There is no fee, no stock to hold and no minimum number of leads. Share when it suits your audience."
    },
    {
        title: 'Your Own Dashboard',
        desc: "Report leads, follow each one through its stages, and see what you are owed and what has been paid in one place."
    },
    {
        title: 'Updates on Every Lead',
        desc: "We email you each time one of your leads moves forward, so you always know where it stands."
    },
    {
        title: 'Your Leads Stay Yours',
        desc: "The first affiliate to report a person owns that lead. Nobody else can claim a customer you reported."
    },
    {
        title: 'Products Worth Recommending',
        desc: "Offer your audience practical AI products that help small businesses in India, backed by our team for setup and support."
    }
];

const responsibilities = [
    {
        title: 'Recommend Honestly',
        desc: "Describe our products as they are. Do not promise results, prices or features we have not stated."
    },
    {
        title: 'Disclose Your Link to Us',
        desc: "Tell your audience that you are a Kartavya Technology affiliate when you recommend us."
    },
    {
        title: 'Report Real Leads',
        desc: "Share only genuine contacts, with their name, mobile number and email, and only with their knowledge and consent."
    },
    {
        title: 'No Spam',
        desc: "Do not send unsolicited bulk messages, calls or emails, and do not buy or scrape contact lists."
    },
    {
        title: 'Use Our Name Properly',
        desc: "Do not claim to be our employee or speak for the company, and keep to the brand material we share with you."
    },
    {
        title: 'Keep Your Details Current',
        desc: "Keep your contact and payment details up to date so that we can pay you without delay."
    }
];

const steps = [
    {
        num: "01",
        title: "Talk to Our Bot",
        desc: `Call ${CALL_NUMBER} to speak to our voice bot, or message our WhatsApp bot. Tell it you want to become an affiliate.`
    },
    {
        num: "02",
        title: "Share Your Profile",
        desc: "The bot asks for your name, contact details and the social media accounts where you have followers."
    },
    {
        num: "03",
        title: "Get Your Invite",
        desc: "Once we confirm that you meet the eligibility, we email you an invitation to set your password and open your dashboard."
    },
    {
        num: "04",
        title: "Refer and Earn",
        desc: "Report the businesses you refer. When they become paying customers, you earn commission every month."
    }
];

const Affiliates = () => {
    return (
        <div className="container section-padding">
            <SEO
                title="Affiliate Program"
                description="Earn recurring commission by referring small businesses to Kartavya Technology. Open to anyone in India with more than 1,000 followers on any social media platform."
                canonical="/affiliates"
            />

            <div className="affiliate-header">
                <span className="eyebrow">Affiliate Program</span>
                <h1 className="affiliate-title">Earn by Helping Businesses Adopt AI</h1>
                <p className="affiliate-lead">
                    If your audience includes small business owners, you can recommend Kartavya Technology
                    and earn a commission every month on each customer you bring.
                </p>
                <div className="affiliate-cta-group">
                    <a href={`tel:${CALL_NUMBER}`} className="btn btn-primary">
                        <FaPhone aria-hidden="true" /> Call Our Voice Bot
                    </a>
                    <a
                        href={whatsappLink("Hi Kartavya Technology — I'd like to apply for the affiliate program.")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline"
                    >
                        <FaWhatsapp aria-hidden="true" /> Apply on WhatsApp
                    </a>
                </div>
            </div>

            <section className="affiliate-section">
                <h2 className="affiliate-heading">Who Can Apply</h2>
                <div className="qualify-box">
                    <p className="qualify-stat">1,000+</p>
                    <div>
                        <h3>Followers on any social media platform</h3>
                        <p>
                            Anyone living in India with more than 1,000 followers on Instagram, YouTube, Facebook,
                            LinkedIn, X or any other social media platform can apply. You do not need a business
                            or any prior experience in sales.
                        </p>
                    </div>
                </div>
            </section>

            <section className="affiliate-section">
                <h2 className="affiliate-heading">Benefits</h2>
                <div className="affiliate-grid">
                    {benefits.map((item) => (
                        <div key={item.title} className="affiliate-card">
                            <h3>{item.title}</h3>
                            <p>{item.desc}</p>
                        </div>
                    ))}
                </div>
                <p className="affiliate-note">
                    Income tax (TDS) is deducted from each commission as required by Indian law, and you are paid
                    the remaining amount. The commission rate may change for new referrals. The rate in force when a
                    month's commission is earned is the rate that applies to that month.
                </p>
            </section>

            <section className="affiliate-section">
                <h2 className="affiliate-heading">Your Responsibilities</h2>
                <div className="affiliate-grid">
                    {responsibilities.map((item) => (
                        <div key={item.title} className="affiliate-card">
                            <h3>{item.title}</h3>
                            <p>{item.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="affiliate-section">
                <h2 className="affiliate-heading">How to Apply</h2>
                <div className="steps-grid">
                    {steps.map((step) => (
                        <div key={step.num}>
                            <span className="step-num">{step.num}</span>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{step.title}</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>{step.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            <div className="cta-box">
                <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Ready to Become an Affiliate?</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                    Applying takes a few minutes. Call {CALL_NUMBER} or message {WHATSAPP_DISPLAY_NUMBER} on WhatsApp.
                </p>
                <div className="affiliate-cta-group affiliate-cta-center">
                    <a href={`tel:${CALL_NUMBER}`} className="btn btn-primary">
                        <FaPhone aria-hidden="true" /> Call Our Voice Bot
                    </a>
                    <a
                        href={whatsappLink("Hi Kartavya Technology — I'd like to apply for the affiliate program.")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline"
                    >
                        <FaWhatsapp aria-hidden="true" /> Apply on WhatsApp
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Affiliates;
