import { useState } from 'react';
import './AnnouncementBanner.css';

const AnnouncementBanner = () => {
    const [dismissed, setDismissed] = useState(false);

    if (dismissed) return null;

    return (
        <div className="announcement-banner">
            <div className="announcement-inner">
                <span className="announcement-badge">New</span>
                <p className="announcement-text">
                    Inferex is now in partnership with{' '}
                    <strong>Anthropic, OpenAI and Meta</strong>.
                </p>
            </div>
            <button
                className="announcement-close"
                onClick={() => setDismissed(true)}
                aria-label="Dismiss announcement"
            >
                ✕
            </button>
        </div>
    );
};

export default AnnouncementBanner;
