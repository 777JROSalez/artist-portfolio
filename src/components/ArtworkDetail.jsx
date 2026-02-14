import React, { useEffect, useState } from 'react';

const ArtworkDetail = ({ artwork, onClose }) => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        // Small delay to trigger entry animation
        requestAnimationFrame(() => setVisible(true));
        // Lock body scroll
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = '';
        };
    }, []);

    const handleClose = () => {
        setVisible(false);
        setTimeout(onClose, 500); // Wait for exit animation
    };

    if (!artwork) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none' // Allow click through initially
        }}>
            {/* Backdrop */}
            <div
                onClick={handleClose}
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundColor: 'rgba(5,5,5,0.95)',
                    opacity: visible ? 1 : 0,
                    transition: 'opacity 0.5s ease',
                    pointerEvents: 'auto',
                    cursor: 'pointer'
                }}
            />

            {/* Content Container */}
            <div style={{
                position: 'relative',
                width: '90%',
                maxWidth: '1400px',
                height: '90vh',
                backgroundColor: '#0a0a0a',
                display: 'flex',
                flexDirection: 'row', // Desktop default
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0) scale(1)' : 'translateY(50px) scale(0.98)',
                transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                pointerEvents: 'auto',
                overflow: 'hidden',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
            }}>

                {/* Close Button */}
                <button
                    onClick={handleClose}
                    style={{
                        position: 'absolute',
                        top: '2rem',
                        right: '2rem',
                        zIndex: 10,
                        background: 'none',
                        border: 'none',
                        color: '#fff',
                        fontSize: '1.5rem',
                        cursor: 'pointer',
                        mixBlendMode: 'difference'
                    }}
                >
                    ✕
                </button>

                {/* Image Side (Left) */}
                <div style={{
                    flex: '1.5',
                    height: '100%',
                    backgroundColor: '#000',
                    position: 'relative'
                }}>
                    <img
                        src={artwork.image}
                        alt={artwork.title}
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'contain'
                        }}
                    />
                </div>

                {/* Info Side (Right) */}
                <div style={{
                    flex: '1',
                    height: '100%',
                    overflowY: 'auto',
                    padding: '4rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '3rem'
                }}>
                    {/* Header */}
                    <div>
                        <span style={{ fontSize: '0.9rem', color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                            {artwork.year} — {artwork.medium}
                        </span>
                        <h2 style={{ fontSize: '3.5rem', fontFamily: 'Syne, sans-serif', fontWeight: 600, margin: '0.5rem 0', lineHeight: 1 }}>
                            {artwork.title}
                        </h2>
                        <p style={{ fontSize: '1.2rem', color: '#ccc', fontStyle: 'italic', maxWidth: '600px' }}>
                            "{artwork.meaning}"
                        </p>
                    </div>

                    {/* Details Grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', borderTop: '1px solid #222', paddingTop: '2rem' }}>
                        <div>
                            <h4 style={{ fontSize: '0.8rem', color: '#666', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Dimensions</h4>
                            <p>{artwork.dimensions}</p>
                        </div>
                        <div>
                            <h4 style={{ fontSize: '0.8rem', color: '#666', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Context</h4>
                            <p>{artwork.context}</p>
                        </div>
                        <div style={{ gridColumn: '1 / -1' }}>
                            <h4 style={{ fontSize: '0.8rem', color: '#666', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Who This Is For</h4>
                            <p>{artwork.audience}</p>
                        </div>
                    </div>

                    {/* Commerce / Action */}
                    <div style={{ marginTop: 'auto' }}>
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', marginBottom: '1.5rem' }}>
                            <span style={{
                                display: 'inline-block',
                                padding: '0.25rem 0.75rem',
                                borderRadius: '100px',
                                border: `1px solid ${artwork.status === 'Available' ? '#4CAF50' : '#666'}`,
                                color: artwork.status === 'Available' ? '#4CAF50' : '#888',
                                fontSize: '0.8rem',
                                textTransform: 'uppercase'
                            }}>
                                {artwork.status}
                            </span>
                            {artwork.price && (
                                <span style={{ fontSize: '1.5rem' }}>
                                    ${artwork.price.toLocaleString()}
                                </span>
                            )}
                        </div>

                        {artwork.status === 'Available' ? (
                            <button style={{
                                width: '100%',
                                padding: '1.25rem',
                                backgroundColor: '#fff',
                                color: '#000',
                                border: 'none',
                                fontSize: '1rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.1em',
                                cursor: 'pointer',
                                transition: 'background 0.2s',
                                fontWeight: 600
                            }}>
                                Acquire Piece
                            </button>
                        ) : (
                            <button disabled style={{
                                width: '100%',
                                padding: '1.25rem',
                                backgroundColor: '#222',
                                color: '#666',
                                border: 'none',
                                fontSize: '1rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.1em',
                                cursor: 'not-allowed'
                            }}>
                                Archived
                            </button>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
};

export default ArtworkDetail;
