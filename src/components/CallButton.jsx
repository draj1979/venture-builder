import { FaPhone } from 'react-icons/fa';
import './CallButton.css';

const CallButton = () => (
    <a
        href="tel:+918031732375"
        className="call-fab"
        aria-label="Call us at +91 80317 32375"
    >
        <FaPhone className="call-fab-icon" aria-hidden="true" />
        <span className="call-fab-label">Call us</span>
    </a>
);

export default CallButton;
