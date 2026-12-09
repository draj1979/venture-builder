import SEO from '../components/SEO';
import './Legal.css';

const EMAIL = 'dharam@kartavyatech.com';

const DataDeletion = () => (
    <main className="legal-page">
        <SEO
            title="Data Deletion Instructions"
            description="How to request deletion of personal information held by Kartavya Technology."
            canonical="/data-deletion"
        />
        <section className="section-padding">
            <div className="container legal-container">
                <p className="legal-eyebrow">Privacy</p>
                <h1 className="legal-title">Data Deletion Instructions</h1>
                <p className="legal-updated">Last updated: 9 December 2026</p>

                <div className="legal-section">
                    <p>You can ask Kartavya Technology, operated by Inferex Pvt Ltd, to delete personal information we hold about you.</p>
                </div>

                <div className="legal-section">
                    <h2>How to make a request</h2>
                    <p>Email <a href={`mailto:${EMAIL}?subject=Personal%20data%20deletion%20request`}>{EMAIL}</a> with the subject line <strong>Personal data deletion request</strong>. Include:</p>
                    <ul>
                        <li>Your name and the email address or phone number you used to contact us.</li>
                        <li>How you interacted with us (for example, by email, a Calendly booking, or WhatsApp).</li>
                        <li>What information or interaction you want deleted, if you know.</li>
                    </ul>
                    <p>Please do not include passwords, payment details, identity documents, or other sensitive information in your email. We may ask for reasonable information to confirm that the request relates to you.</p>
                </div>

                <div className="legal-section">
                    <h2>What happens next</h2>
                    <p>We will review your request and respond within 30 days. If we need more time or information to locate the relevant records, we will let you know. Where deletion is appropriate, we will delete or de-identify the information we control.</p>
                    <p>We may need to retain limited information where required by law, to resolve disputes, or to protect our legal rights. Any retained information will be handled in accordance with our Privacy Policy and applicable requirements.</p>
                </div>

                <div className="legal-section">
                    <h2>Information held by other services</h2>
                    <p>If you booked through Calendly or messaged us through WhatsApp, those providers may separately hold your information under their own policies. You can also contact the relevant provider directly to request deletion from its service. We can address information shared with us, but cannot delete records held solely by another provider.</p>
                </div>

                <div className="legal-section">
                    <h2>Related information</h2>
                    <p>Read our <a href="/privacy">Privacy Policy</a> for more about the information we collect, how we use it, and your privacy rights.</p>
                </div>
            </div>
        </section>
    </main>
);

export default DataDeletion;
