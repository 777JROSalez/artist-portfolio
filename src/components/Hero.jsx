import React, { useEffect, useState } from 'react';
import { ARTWORKS } from '../data/db';

const Hero = () => {
    // Duplicate items to ensure seamless loop
    // We need enough items to fill the width + buffer
    const loopItems = [...ARTWORKS, ...ARTWORKS, ...ARTWORKS];

    return (
        <section className="hero-section">
            {/* Title Overlay */}
            <h1 className="hero-title">
                Visual <br />
                <span className="hero-subtitle">
                    Artist
                </span>
            </h1>

            {/* Marquee Track */}
            <div className="marquee-track">
                {loopItems.map((item, index) => (
                    <div
                        key={`${item.id}-${index}`}
                        className="hero-item"
                    >
                        <img
                            src={item.image}
                            alt={item.title}
                            className="hero-image"
                        />
                    </div>
                ))}
            </div>

            {/* Gradient Vignette */}
            <div className="hero-vignette" />
        </section>
    );
};

export default Hero;
