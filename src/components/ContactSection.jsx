import React from 'react';

const ContactSection = () => {
    return (
        <section id="contact" className="contact-section">
            <div className="contact-container">
                <h2 className="contact-title">Commission Inquiry</h2>
                <p className="contact-text">
                    Available for select commissions and collaborations.
                </p>

                <a href="mailto:contact@artist.com" className="contact-email">
                    contact@artist.com
                </a>

                <div className="contact-socials">
                    <a href="#" className="social-link">Instagram</a>
                    <a href="#" className="social-link">Twitter</a>
                    <a href="#" className="social-link">LinkedIn</a>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
