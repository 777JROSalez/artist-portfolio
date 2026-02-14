import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ARTWORKS, THEMES, MEDIUMS } from '../data/db';
import ArtworkDetail from '../components/ArtworkDetail';
import SEOHead from '../components/SEOHead';
import '../styles/collection.css';

const GalleryItem = ({ title, medium, theme, image, price, onClick }) => (
    <div className="gallery-item" onClick={onClick}>
        <img src={image} alt={title} loading="lazy" />
        <div className="gallery-item-content">
            <h3 className="gallery-item-title">{title}</h3>
            <div className="gallery-item-meta">
                <span>{medium}</span>
                <span>•</span>
                <span>{theme}</span>
            </div>
            {price && (
                <div style={{
                    marginTop: '0.5rem',
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    color: '#BFF549'
                }}>
                    ${price.toLocaleString()}
                </div>
            )}
        </div>
    </div>
);

function AvailableCollection() {
    const [selectedArtwork, setSelectedArtwork] = useState(null);

    const availableWorks = ARTWORKS.filter(art => art.status === 'Available');

    return (
        <>
            <SEOHead
                title="Available Works | Artist Portfolio"
                description="Acquire museum-quality contemporary art pieces. Original works available for purchase and private inquiry."
                keywords="buy art, contemporary art for sale, original artwork, art collection, available artworks"
                ogType="website"
            />
            <section className="gallery-section" style={{ minHeight: '100vh', paddingTop: '8rem' }}>
                <header className="gallery-header">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <Link
                            to="/"
                            style={{
                                color: '#666',
                                textDecoration: 'none',
                                fontSize: '0.9rem',
                                transition: 'color 0.2s'
                            }}
                        >
                            ← Back to Home
                        </Link>
                        <h2 className="gallery-title">Available Works</h2>
                        <p style={{ color: '#888', fontSize: '1.1rem', maxWidth: '600px' }}>
                            Original pieces ready for acquisition. Each work is one-of-a-kind and ships with a certificate of authenticity.
                        </p>
                    </div>

                    <div style={{
                        display: 'flex',
                        gap: '1rem',
                        marginTop: '2rem',
                        paddingBottom: '2rem',
                        borderBottom: '1px solid #222'
                    }}>
                        <Link
                            to="/collection/available"
                            style={{
                                padding: '0.75rem 1.5rem',
                                backgroundColor: '#fff',
                                color: '#000',
                                textDecoration: 'none',
                                borderRadius: '8px',
                                fontWeight: 600,
                                fontSize: '0.9rem'
                            }}
                        >
                            Available
                        </Link>
                        <Link
                            to="/collection/archive"
                            style={{
                                padding: '0.75rem 1.5rem',
                                backgroundColor: 'transparent',
                                color: '#666',
                                textDecoration: 'none',
                                border: '1px solid #333',
                                borderRadius: '8px',
                                fontWeight: 600,
                                fontSize: '0.9rem',
                                transition: 'all 0.2s'
                            }}
                        >
                            Archive
                        </Link>
                    </div>
                </header>

                <div className="gallery-grid" style={{ marginTop: '4rem' }}>
                    {availableWorks.length > 0 ? (
                        availableWorks.map(item => (
                            <GalleryItem
                                key={item.id}
                                {...item}
                                theme={THEMES.find(t => t.id === item.theme)?.name}
                                medium={MEDIUMS.find(m => m.id === item.medium)?.name}
                                onClick={() => setSelectedArtwork(item)}
                            />
                        ))
                    ) : (
                        <div className="gallery-empty">
                            No available works at this time. Check back soon.
                        </div>
                    )}
                </div>
            </section>

            {selectedArtwork && (
                <ArtworkDetail
                    artwork={selectedArtwork}
                    onClose={() => setSelectedArtwork(null)}
                />
            )}
        </>
    );
}

export default AvailableCollection;
