import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, canonical, ogType, ogImage, twitterHandle }) => {
    const siteName = 'Kartavya Technology';
    const fullTitle = title ? `${title} | ${siteName}` : siteName;
    const siteUrl = 'https://www.kartavyatech.com';
    const pageUrl = new URL(canonical || '/', siteUrl).href;
    const shareImage = new URL(ogImage || '/og-card.jpg', siteUrl).href;

    return (
        <Helmet>
            {/* Standard metadata tags */}
            <title>{fullTitle}</title>
            <meta name='description' content={description} />

            {/* Canonical link */}
            <link rel="canonical" href={pageUrl} />

            {/* Open Graph / Facebook / WhatsApp */}
            <meta property="og:type" content={ogType || 'website'} />
            <meta property="og:site_name" content={siteName} />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={pageUrl} />
            <meta property="og:image" content={shareImage} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
            <meta property="og:image:type" content="image/jpeg" />
            <meta property="og:image:alt" content="AI agent connected to CRM, ERP, APIs, employees, databases and a knowledge base" />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:url" content={pageUrl} />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={shareImage} />
            <meta name="twitter:image:alt" content="AI agent connected to CRM, ERP, APIs, employees, databases and a knowledge base" />
            {twitterHandle && <meta name="twitter:site" content={twitterHandle} />}
        </Helmet>
    );
};

export default SEO;
