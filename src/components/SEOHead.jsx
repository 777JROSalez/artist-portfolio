import { useEffect } from 'react';

/**
 * SEOHead component for managing page-specific meta tags
 * Sets document title, meta description, keywords, and Open Graph tags
 */
const SEOHead = ({
    title = 'Artist Portfolio',
    description = 'Contemporary art and digital works',
    keywords = 'art, contemporary art, digital art, sculpture',
    ogImage = '/og-image.jpg',
    ogType = 'website'
}) => {
    useEffect(() => {
        // Set document title
        document.title = title;

        // Set or update meta description
        let metaDescription = document.querySelector('meta[name="description"]');
        if (!metaDescription) {
            metaDescription = document.createElement('meta');
            metaDescription.name = 'description';
            document.head.appendChild(metaDescription);
        }
        metaDescription.content = description;

        // Set or update meta keywords
        let metaKeywords = document.querySelector('meta[name="keywords"]');
        if (!metaKeywords) {
            metaKeywords = document.createElement('meta');
            metaKeywords.name = 'keywords';
            document.head.appendChild(metaKeywords);
        }
        metaKeywords.content = keywords;

        // Set Open Graph title
        let ogTitle = document.querySelector('meta[property="og:title"]');
        if (!ogTitle) {
            ogTitle = document.createElement('meta');
            ogTitle.setAttribute('property', 'og:title');
            document.head.appendChild(ogTitle);
        }
        ogTitle.content = title;

        // Set Open Graph description
        let ogDescription = document.querySelector('meta[property="og:description"]');
        if (!ogDescription) {
            ogDescription = document.createElement('meta');
            ogDescription.setAttribute('property', 'og:description');
            document.head.appendChild(ogDescription);
        }
        ogDescription.content = description;

        // Set Open Graph image
        let ogImageTag = document.querySelector('meta[property="og:image"]');
        if (!ogImageTag) {
            ogImageTag = document.createElement('meta');
            ogImageTag.setAttribute('property', 'og:image');
            document.head.appendChild(ogImageTag);
        }
        ogImageTag.content = ogImage;

        // Set Open Graph type
        let ogTypeTag = document.querySelector('meta[property="og:type"]');
        if (!ogTypeTag) {
            ogTypeTag = document.createElement('meta');
            ogTypeTag.setAttribute('property', 'og:type');
            document.head.appendChild(ogTypeTag);
        }
        ogTypeTag.content = ogType;

    }, [title, description, keywords, ogImage, ogType]);

    return null; // This component doesn't render anything
};

export default SEOHead;
