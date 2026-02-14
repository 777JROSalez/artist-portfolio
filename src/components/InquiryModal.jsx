import React, { useState } from 'react';

const InquiryModal = ({ artwork, onClose }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        intent: 'Personal Collection',
        message: ''
    });
    const [status, setStatus] = useState('idle'); // idle, submitting, success

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('submitting');

        // Simulate API call
        setTimeout(() => {
            setStatus('success');
            // In a real app, this would send data to a backend/email service
        }, 1500);
    };

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            zIndex: 2000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
        }}>
            {/* Backdrop */}
            <div
                onClick={onClose}
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    backdropFilter: 'blur(5px)'
                }}
            />

            {/* Form Container */}
            <div style={{
                position: 'relative',
                width: '90%',
                maxWidth: '500px',
                backgroundColor: '#111',
                border: '1px solid #333',
                padding: '3rem',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
            }}>
                <button
                    onClick={onClose}
                    style={{
                        position: 'absolute',
                        top: '1.5rem',
                        right: '1.5rem',
                        background: 'none',
                        border: 'none',
                        color: '#fff',
                        fontSize: '1.2rem',
                        cursor: 'pointer'
                    }}
                >
                    ✕
                </button>

                {status === 'success' ? (
                    <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                        <h3 style={{ fontSize: '1.5rem', fontFamily: 'Syne, sans-serif', marginBottom: '1rem' }}>Request Sent</h3>
                        <p style={{ color: '#aaa', lineHeight: 1.6 }}>
                            Thank you for your interest in "{artwork.title}".<br />
                            I will review your inquiry and respond personally within 24 hours.
                        </p>
                        <button
                            onClick={onClose}
                            style={{
                                marginTop: '2rem',
                                background: '#fff',
                                color: '#000',
                                border: 'none',
                                padding: '0.8rem 2rem',
                                textTransform: 'uppercase',
                                fontSize: '0.8rem',
                                cursor: 'pointer'
                            }}
                        >
                            Return to Artwork
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div style={{ marginBottom: '1rem' }}>
                            <span style={{ fontSize: '0.8rem', color: '#666', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Inquiry For</span>
                            <h3 style={{ fontSize: '1.5rem', fontFamily: 'Syne, sans-serif', marginTop: '0.5rem' }}>{artwork.title}</h3>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <div style={{ flex: 1 }}>
                                <label style={{ display: 'block', fontSize: '0.8rem', color: '#888', marginBottom: '0.5rem' }}>Name</label>
                                <input
                                    required
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    style={{ width: '100%', background: '#222', border: '1px solid #333', padding: '0.8rem', color: '#fff' }}
                                />
                            </div>
                            <div style={{ flex: 1 }}>
                                <label style={{ display: 'block', fontSize: '0.8rem', color: '#888', marginBottom: '0.5rem' }}>Email</label>
                                <input
                                    required
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    style={{ width: '100%', background: '#222', border: '1px solid #333', padding: '0.8rem', color: '#fff' }}
                                />
                            </div>
                        </div>

                        <div>
                            <label style={{ display: 'block', fontSize: '0.8rem', color: '#888', marginBottom: '0.5rem' }}>Intent</label>
                            <select
                                value={formData.intent}
                                onChange={(e) => setFormData({ ...formData, intent: e.target.value })}
                                style={{ width: '100%', background: '#222', border: '1px solid #333', padding: '0.8rem', color: '#fff' }}
                            >
                                <option>Personal Collection</option>
                                <option>Corporate / Office</option>
                                <option>Gallery Representation</option>
                                <option>Other</option>
                            </select>
                        </div>

                        <div>
                            <label style={{ display: 'block', fontSize: '0.8rem', color: '#888', marginBottom: '0.5rem' }}>Message</label>
                            <textarea
                                rows="4"
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                style={{ width: '100%', background: '#222', border: '1px solid #333', padding: '0.8rem', color: '#fff' }}
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={status === 'submitting'}
                            style={{
                                background: '#fff',
                                color: '#000',
                                border: 'none',
                                padding: '1rem',
                                textTransform: 'uppercase',
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                cursor: status === 'submitting' ? 'wait' : 'pointer',
                                opacity: status === 'submitting' ? 0.7 : 1
                            }}
                        >
                            {status === 'submitting' ? 'Sending...' : 'Send Inquiry'}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default InquiryModal;
