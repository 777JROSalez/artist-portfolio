import sculpImg from '../assets/sculpture.png';
import voidImg from '../assets/void.png';
import prismImg from '../assets/prism.png';
import paintImg from '../assets/painting.png';

export const THEMES = [
    { id: 'entropy', name: 'Entropy', description: 'Exploring the decay of digital structures.' },
    { id: 'ethereal', name: 'Ethereal', description: 'Forms that dissolve into light.' },
    { id: 'void', name: 'Void', description: 'The beauty of absence.' },
];

export const MEDIUMS = [
    { id: 'sculpture', name: 'Sculpture', explanation: 'Digital forms rendered in physical space.' },
    { id: 'digital', name: 'Digital', explanation: 'Pure code and light.' },
    { id: 'photography', name: 'Photography', explanation: 'Capturing the unseen.' },
    { id: 'painting', name: 'Painting', explanation: 'Traditional strokes, modern mindset.' },
];

export const ARTWORKS = [
    {
        id: 'ethereal-form',
        title: 'Ethereal Form',
        slug: 'ethereal-form',
        image: sculpImg,
        medium: 'sculpture',
        theme: 'ethereal',
        dimensions: '24x36x12 in',
        year: 2024,
        status: 'Available',
        price: 12000,
        shortDescription: 'A study in weightlessness and light.',
        meaning: 'This piece challenges the density of matter. I wanted to create something that looked heavy but felt weightless, a contradiction of form.',
        audience: 'For those who seek silence in a noisy world.',
        context: 'Created during a period of isolation, focusing on how light interacts with raw digital geometry.'
    },
    {
        id: 'void-space',
        title: 'Void Space',
        slug: 'void-space',
        image: voidImg,
        medium: 'digital',
        theme: 'void',
        dimensions: '4K Resolution',
        year: 2023,
        status: 'Sold',
        price: null,
        shortDescription: 'Where nothingness becomes structure.',
        meaning: 'An exploration of the negative space that defines our digital existence. It asks: is the data more real than the display?',
        audience: 'Collectors of new media and philosophical artifacts.',
        context: 'Inspired by the black hole imaging project.'
    },
    {
        id: 'luminescence',
        title: 'Luminescence',
        slug: 'luminescence',
        image: prismImg,
        medium: 'photography',
        theme: 'ethereal',
        dimensions: '30x40 in',
        year: 2024,
        status: 'Inquiry Only',
        price: 4500,
        shortDescription: 'Light captured as a physical object.',
        meaning: 'Refraction of light through synthetic materials. This is not a render, but a photograph of a digital projection.',
        audience: 'Lovers of technical ambiguity.',
        context: 'Part of the "Synthetic Light" series exhibiting in Tokyo.'
    },
    {
        id: 'abstract-one',
        title: 'Abstract One',
        slug: 'abstract-one',
        image: paintImg,
        medium: 'painting',
        theme: 'entropy',
        dimensions: '48x48 in',
        year: 2022,
        status: 'Available',
        price: 8500,
        shortDescription: 'Chaos organized on canvas.',
        meaning: 'The breakdown of order into beautiful noise. Layers of digital planning executed with physical oil paint.',
        audience: 'Those who appreciate the bridge between old and new worlds.',
        context: 'A reaction to the precision of AI art—returning to the mess of oil.'
    }
];
