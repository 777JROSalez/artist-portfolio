import React from 'react';
import Layout from '../components/Layout';
import Hero from '../components/Hero';
import Gallery from '../components/Gallery';
import AboutSection from '../components/AboutSection';
import ContactSection from '../components/ContactSection';

function HomePage() {
    return (
        <Layout>
            <Hero />
            <Gallery />
            <AboutSection />
            <ContactSection />
        </Layout>
    );
}

export default HomePage;
