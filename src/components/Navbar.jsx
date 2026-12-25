import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const navItems = [
    { path: '/', label: 'Home' },
    { path: '/solutions', label: 'Solutions' },
    { path: '/how-it-works', label: 'How It Works' },
    { path: '/affiliates', label: 'Affiliates' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
];

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    // Close menu when route changes
    useEffect(() => {
        setIsMenuOpen(false);
    }, [location]);

    // Prevent scrolling when menu is open
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isMenuOpen]);

    const isActive = (path) => {
        return location.pathname === path ? { color: 'var(--text-primary)' } : { color: 'var(--text-secondary)' };
    };

    return (
        <header className={`header ${isMenuOpen ? 'menu-open' : ''}`}>
            <div className="container nav-container">
                <Link to="/" className="logo">
                    <img
                        src="/logo.png"
                        alt="Kartavya Technology Logo"
                        className="logo-rotate"
                        style={{ width: '40px', height: '40px', objectFit: 'contain' }}
                    />
                    Kartavya Technology
                </Link>

                <button
                    type="button"
                    className={`menu-btn ${isMenuOpen ? 'open' : ''}`}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isMenuOpen}
                    aria-controls="primary-navigation"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                <nav id="primary-navigation" className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
                    {navItems.map(({ path, label }) => (
                        <Link
                            key={path}
                            to={path}
                            className="nav-link"
                            style={isActive(path)}
                        >
                            {label}
                        </Link>
                    ))}
                </nav>
            </div>
        </header>
    );
};

export default Navbar;
