import React from 'react';
import { Link } from 'react-router-dom';
import { ARTWORKS, THEMES, MEDIUMS } from '../data/db';

const GalleryPreviewItem = ({ title, medium, theme, image, status }) => (
    <div className="gallery-item">
        <img
            src={image}
            alt={title}
            loading="lazy"
            style={{ opacity: status === 'Sold' ? 0.5 : 1 }}
        />
        <div className="gallery-item-content">
            <h3 className="gallery-item-title">{title}</h3>
            <div className="gallery-item-meta">
                <span>{medium}</span>
                <span>•</span>
                <span>{theme}</span>
            </div>
        </div>
    </div>
);

const Gallery = () => {
    const availableWorks = ARTWORKS.filter(art => art.status === 'Available').slice(0, 4);
    const archivedWorks = ARTWORKS.filter(art => art.status !== 'Available').slice(0, 4);

    return (
        <section id="work" className="gallery-section">
            <header className="gallery-header">
                <h2 className="gallery-title">Selected Works</h2>
                <p style={{ color: '#888', fontSize: '1.1rem', maxWidth: '600px' }}>
                    Explore the collection of available pieces and archived works.
                </p>
            </header>

            {/* Available Preview */}
            <div style={{ marginBottom: '6rem' }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '2rem',
                    paddingBottom: '1rem',
                    borderBottom: '1px solid #222'
                }}>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Available Now</h3>
                    <Link
                        to="/collection/available"
                        style={{
                            padding: '0.75rem 1.5rem',
                            backgroundColor: '#fff',
                            color: '#000',
                            textDecoration: 'none',
                            borderRadius: '8px',
                            fontWeight: 600,
                            fontSize: '0.9rem',
                            transition: 'transform 0.2s',
                            display: 'inline-block'
                        }}
                    >
                        View All Available →
                    </Link>
                </div>

                <div className="gallery-grid">
                    {availableWorks.map(item => (
                        <GalleryPreviewItem
                            key={item.id}
                            {...item}
                            theme={THEMES.find(t => t.id === item.theme)?.name}
                            medium={MEDIUMS.find(m => m.id === item.medium)?.name}
                        />
                    ))}
                </div>
            </div>

            {/* Archive Preview */}
            <div>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '2rem',
                    paddingBottom: '1rem',
                    borderBottom: '1px solid #222'
                }}>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: 600, color: '#888' }}>The Archive</h3>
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
                            transition: 'all 0.2s',
                            display: 'inline-block'
                        }}
                    >
                        View Archive →
                    </Link>
                </div>

                <div className="gallery-grid">
                    {archivedWorks.map(item => (
                        <div key={item.id} style={{ opacity: 0.6 }}>
                            <GalleryPreviewItem
                                {...item}
                                theme={THEMES.find(t => t.id === item.theme)?.name}
                                medium={MEDIUMS.find(m => m.id === item.medium)?.name}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;
