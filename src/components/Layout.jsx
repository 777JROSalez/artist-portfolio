import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';

const Layout = () => {
    const location = useLocation();

    const isActive = (path) => {
        if (path === '/') {
            return location.pathname === '/';
        }
        return location.pathname.startsWith(path);
    };

    return (
        <div className="app-container">
            <header className="app-header">
                <div className="logo">
                    <Link to="/" className="logo-link">Artist Name</Link>
                </div>
                <nav>
                    <ul className="nav-list">
                        <li>
                            <Link
                                to="/"
                                className={`nav-link ${isActive('/') && location.pathname === '/' ? 'active' : ''}`}
                            >
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/collection/available"
                                className={`nav-link ${isActive('/collection/available') ? 'active' : ''}`}
                            >
                                Available Works
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/collection/archive"
                                className={`nav-link ${isActive('/collection/archive') ? 'active' : ''}`}
                            >
                                Archive
                            </Link>
                        </li>
                        <li>
                            <a href="#about" className="nav-link">About</a>
                        </li>
                        <li>
                            <a href="#contact" className="nav-link">Contact</a>
                        </li>
                    </ul>
                </nav>
            </header>

            <main>
                <Outlet />
            </main>

            <footer className="app-footer">
                <div className="footer-content">
                    <p>&copy; {new Date().getFullYear()} Artist Name. All rights reserved.</p>
                    <div className="socials">
                        {/* Social links placeholder */}
                        <span className="footer-social-link">Instagram</span>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Layout;

