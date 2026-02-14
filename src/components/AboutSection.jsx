import React from 'react';

const AboutSection = () => {
    return (
        <section id="about" className="about-section">
            <div className="about-container">
                <div className="about-image-wrapper">
                    <img
                        src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=2788&auto=format&fit=crop"
                        alt="Artist portrait"
                        className="about-image"
                        loading="lazy"
                    />
                </div>
                <div className="about-content">
                    <h2 className="about-title">Philosophy</h2>
                    <p className="about-text">
                        My work explores the intersection of digital chaos and organic order.
                        Drawing inspiration from algorithmic patterns and natural phenomena,
                        I create visual experiences that challenge perception and invite
                        deep contemplation.
                    </p>
                    <p className="about-text">
                        Every piece is a dialogue between intention and chance, tailored
                        to transform spaces and evoke visceral emotional responses.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
