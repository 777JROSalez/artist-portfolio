import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ARTWORKS, THEMES, MEDIUMS } from '../data/db';
import ArtworkDetail from '../components/ArtworkDetail';
import SEOHead from '../components/SEOHead';
import '../styles/collection.css';

const ArchiveItem = ({ title, medium, theme, image, year, onClick }) => (
    <div className="gallery-item" onClick={onClick}>
        <div style={{ position: 'relative' }}>
            <img
                src={image}
                alt={title}
                loading="lazy"
                style={{
                    filter: 'grayscale(60%)',
                    opacity: 0.7
                }}
            />
            <div style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                padding: '0.3rem 0.8rem',
                backgroundColor: 'rgba(0,0,0,0.7)',
                backdropFilter: 'blur(10px)',
                color: '#888',
                fontSize: '0.7rem',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                borderRadius: '4px',
                border: '1px solid rgba(255,255,255,0.1)'
            }}>
                Collected
            </div>
        </div>
        <div className="gallery-item-content">
            <h3 className="gallery-item-title">{title}</h3>
            <div className="gallery-item-meta">
                <span>{year}</span>
                <span>•</span>
                <span>{medium}</span>
                <span>•</span>
                <span>{theme}</span>
            </div>
        </div>
    </div>
);

function ArchiveCollection() {
    const [selectedArtwork, setSelectedArtwork] = useState(null);

    const archivedWorks = ARTWORKS.filter(art => art.status === 'Sold' || art.status === 'Inquiry Only');

    return (
        <>
            <SEOHead
                title="Archive | Artist Portfolio"
                description="Explore the archive of collected works. A chronicle of pieces that have found their homes and represent the evolution of the studio's vision."
                keywords="art archive, sold artwork, art collection history, contemporary art gallery, artist portfolio"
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
                        <h2 className="gallery-title">The Archive</h2>
                        <p style={{ color: '#888', fontSize: '1.1rem', maxWidth: '600px' }}>
                            A chronicle of works that have found their homes. These pieces represent the evolution of the studio's vision and craft.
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
                            Available
                        </Link>
                        <Link
                            to="/collection/archive"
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
                            Archive
                        </Link>
                    </div>
                </header>

                <div className="gallery-grid" style={{ marginTop: '4rem' }}>
                    {archivedWorks.length > 0 ? (
                        archivedWorks.map(item => (
                            <ArchiveItem
                                key={item.id}
                                {...item}
                                theme={THEMES.find(t => t.id === item.theme)?.name}
                                medium={MEDIUMS.find(m => m.id === item.medium)?.name}
                                onClick={() => setSelectedArtwork(item)}
                            />
                        ))
                    ) : (
                        <div className="gallery-empty">
                            Archive coming soon.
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

export default ArchiveCollection;
