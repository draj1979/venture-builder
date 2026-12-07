import { FaPhone } from 'react-icons/fa';
import './CallButton.css';

const CallButton = () => (
    <a
        href="tel:080-64345206"
        className="call-fab"
        aria-label="Call us at 080-64345206"
    >
        <FaPhone className="call-fab-icon" aria-hidden="true" />
        <span className="call-fab-label">Call us</span>
    </a>
);

export default CallButton;
