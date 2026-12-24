import { useEffect } from 'react';
import { FaPhone, FaWhatsapp } from 'react-icons/fa';
import SEO from '../components/SEO';
import { WHATSAPP_DISPLAY_NUMBER, whatsappLink } from '../data/whatsapp';
import './Contact.css';

const Contact = () => {
    useEffect(() => {
        // Load Calendly script
        const script = document.createElement('script');
        script.src = 'https://assets.calendly.com/assets/external/widget.js';
        script.async = true;
        document.body.appendChild(script);

        return () => {
            document.body.removeChild(script);
        };
    }, []);

    return (
        <main className="contact-page">
            <SEO
                title="Contact Us"
                description="Talk to Kartavya Technology about adopting AI in your business."
                canonical="/contact"
            />
            <section className="contact-hero section-padding">
                <div className="container">
                    <div className="hero-content text-center">
                        <h1 className="hero-title">Let's Bring AI to Your Business</h1>
                        <p className="hero-subtitle">
                            Tell us what is taking your time or costing you customers,
                            and we will help you find the right solution.
                        </p>
                    </div>
                </div>
            </section>

            <section className="contact-methods section-padding">
                <div className="container">
                    <div className="contact-grid">
                        <div className="contact-info">
                            <div className="info-card">
                                <h3>Email Us</h3>
                                <p>Write to us about our products, pricing or partnerships.</p>
                                <a href="mailto:hello@kartavyatech.com" className="info-link">hello@kartavyatech.com</a>
                            </div>

                            <div className="info-card">
                                <h3>Chat on WhatsApp</h3>
                                <p>Message our assistant for a quick answer about our products and how to get started.</p>
                                <a
                                    href={whatsappLink('Hi Kartavya Technology — I came from your contact page and have a question.')}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="info-link whatsapp-link"
                                >
                                    <FaWhatsapp aria-hidden="true" />
                                    {WHATSAPP_DISPLAY_NUMBER}
                                </a>
                            </div>

                            <div className="info-card">
                                <h3>Registered Address</h3>
                                <p>B-Hive, 27th Main, HSR, Bangalore-560102</p>
                                <a href="tel:+918031732375" className="info-link phone-link">
                                    <FaPhone aria-hidden="true" />
                                    +91 80317 32375
                                </a>
                            </div>

                            <div className="info-card">
                                <h3>Office</h3>
                                <p>419, Asset Alcazar, Sarjapur Road, Bangalore, Karnataka, India</p>
                            </div>
                        </div>

                        <div className="calendly-section">
                            <div className="calendly-card">
                                <h3>Schedule a Meeting</h3>
                                <p className="text-secondary mb-4">Select a time that works best for you to discuss your business.</p>
                                {/* Calendly inline widget */}
                                <div
                                    className="calendly-inline-widget"
                                    data-url="https://calendly.com/dharam-tiwari/30min?hide_landing_page_details=1&hide_gdpr_banner=1"
                                    style={{ minWidth: '320px', height: '600px' }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Contact;
