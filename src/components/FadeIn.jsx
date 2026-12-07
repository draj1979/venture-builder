import { useEffect, useRef, useState } from 'react';

const FadeIn = ({ children, delay = 0, className = '' }) => {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setVisible(true);
                        observer.disconnect();
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -10% 0px' }
        );
        observer.observe(el);

        // Some mobile browsers skip the initial intersection check, leaving the element at opacity 0.
        const fallback = window.setTimeout(() => setVisible(true), 1000);

        return () => {
            observer.disconnect();
            window.clearTimeout(fallback);
        };
    }, []);

    return (
        <div
            ref={ref}
            className={`fade-in-up ${visible ? 'is-visible' : ''} ${className}`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
};

export default FadeIn;
