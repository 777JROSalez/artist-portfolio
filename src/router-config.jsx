import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import Layout from './components/Layout';
import App from './App';
import AvailableCollection from './pages/AvailableCollection';
import ArchiveCollection from './pages/ArchiveCollection';

// Router configuration for multi-route gallery architecture
const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                index: true,
                element: <App />,
            },
            {
                path: 'collection/available',
                element: <AvailableCollection />,
            },
            {
                path: 'collection/archive',
                element: <ArchiveCollection />,
            },
        ],
    },
]);

export default router;
