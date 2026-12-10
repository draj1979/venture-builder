import SEO from '../components/SEO';
import './TermsOfUse.css';

const TermsOfUse = () => (
    <main className="terms-page section-padding">
        <SEO
            title="Terms of Use"
            description="Terms governing your use of the Kartavya Technology website."
            canonical="/terms-of-use"
        />
        <article className="container terms-content">
            <header className="terms-header">
                <p className="terms-eyebrow">Legal</p>
                <h1>Terms of Use</h1>
                <p>Last updated: December 11, 2026</p>
            </header>

            <p>These Terms of Use apply to your access to and use of kartavyatech.com (the “Website”), operated by Kartavya Technology, the trade name of Inferex Pvt Ltd (“Kartavya”, “we”, “us” or “our”). By using the Website, you agree to these terms. If you do not agree, please do not use the Website.</p>

            <section>
                <h2>1. About this Website</h2>
                <p>The Website provides general information about our company, digital transformation and AI-related offerings, and ways to contact us. Website content is for general information only. It is not a binding offer, professional advice, or a guarantee that a particular product or service is suitable for your needs.</p>
                <p>Any services you engage from us may be governed by a separate proposal, order form, or written agreement. If that agreement conflicts with these terms, the separate agreement controls for the relevant services.</p>
            </section>

            <section>
                <h2>2. Acceptable use</h2>
                <p>You may use the Website only for lawful purposes. You must not misuse it, attempt to gain unauthorised access to any system or data, disrupt its operation, introduce malicious code, or use automated means to collect content in a way that harms the Website or violates applicable law.</p>
            </section>

            <section>
                <h2>3. Intellectual property</h2>
                <p>Unless stated otherwise, the Website and its text, design, graphics, logos and other materials belong to or are licensed to Inferex Pvt Ltd and are protected by applicable intellectual property laws. You may view and use them for personal or internal business reference. You may not reproduce, modify, distribute, publish or commercially exploit them without our prior written permission, except where applicable law allows.</p>
            </section>

            <section>
                <h2>4. Third-party services and links</h2>
                <p>The Website may link to third-party websites or use third-party services, such as scheduling or messaging tools. Those services are governed by their own terms and privacy policies. We do not control third-party content or services, and a link does not mean we endorse them.</p>
            </section>

            <section>
                <h2>5. Website availability and information</h2>
                <p>We aim to keep the Website information useful and current, but content may change and may contain errors or omissions. We may update, suspend or remove Website content at any time. To the extent permitted by law, the Website is provided on an “as available” basis, without warranties that it will always be available, error-free or fit for a particular purpose.</p>
            </section>

            <section>
                <h2>6. Limitation of liability</h2>
                <p>To the extent permitted by applicable law, Inferex Pvt Ltd is not liable for indirect, incidental, special or consequential loss arising from or related to your use of, or inability to use, the Website. Nothing in these terms excludes or limits liability that cannot lawfully be excluded or limited, or affects rights you have under applicable consumer protection laws.</p>
            </section>

            <section>
                <h2>7. Refund policy</h2>
                <p>Any business may claim a refund within one week of purchase by writing to <a href="mailto:dharam@kartavyatech.com">dharam@kartavyatech.com</a>.</p>
            </section>

            <section>
                <h2>8. Cancellation policy</h2>
                <p>You may cancel any product you have purchased at any time. A refund will be granted when you cancel.</p>
            </section>

            <section>
                <h2>9. Changes to these terms</h2>
                <p>We may revise these terms from time to time by posting an updated version on this page and changing the “Last updated” date. Your continued use of the Website after an update means you accept the revised terms.</p>
            </section>

            <section>
                <h2>10. Governing law and contact</h2>
                <p>These terms are governed by the laws of India. Subject to any mandatory rights or jurisdiction provided by applicable law, courts in Bengaluru, Karnataka will have jurisdiction over disputes relating to these terms or the Website.</p>
                <p>Questions about these terms? Contact us at <a href="mailto:hello@kartavyatech.com">hello@kartavyatech.com</a>.</p>
                <address>Inferex Pvt Ltd<br />419, Asset Alcazar, Sarjapur Road<br />Bengaluru, Karnataka, India</address>
            </section>
        </article>
    </main>
);

export default TermsOfUse;
