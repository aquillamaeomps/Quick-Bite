
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../src/style/sidebar.css';

function Sidebar({ activeSection, onNavigate }) {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        if (!isOpen) return undefined;

        const closeOnEscape = (event) => {
            if (event.key === 'Escape') setIsOpen(false);
        };

        window.addEventListener('keydown', closeOnEscape);
        return () => window.removeEventListener('keydown', closeOnEscape);
    }, [isOpen]);

    const menuItems = [
        { name: 'Dashboard', icon: 'bi-grid', path: '/home' },
        { name: 'Food Menu', icon: 'bi-cup-hot', path: '/food-menu' },
        { name: 'My Cart', icon: 'bi-cart3', path: '/cart' },
        { name: 'My Orders', icon: 'bi-receipt', path: '/order-history' },
        { name: 'Order History', icon: 'bi-clock-history', path: '/order-history' }
    ];

    const handleNavigation = (name, path) => {
        if (onNavigate) {
            onNavigate(name);
        } else if (path) {
            navigate(path);
        }

        setIsOpen(false);
    };

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <>
            <button
                type="button"
                className="sidebar-menu-toggle"
                onClick={() => setIsOpen((open) => !open)}
                aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={isOpen}
                aria-controls="customer-sidebar"
            >
                <i className={`bi ${isOpen ? 'bi-x-lg' : 'bi-list'}`}></i>
            </button>

            <button
                type="button"
                className={`sidebar-overlay ${isOpen ? 'overlay-open' : ''}`}
                onClick={() => setIsOpen(false)}
                aria-label="Close navigation menu"
                tabIndex={isOpen ? 0 : -1}
            />

            <aside
                id="customer-sidebar"
                className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}
            >
                <div className="sidebar-brand">
                    <div>
                        <h2>Quick-bite</h2>
                        <span>CUSTOMER PORTAL</span>
                    </div>
                </div>

                <div className="sidebar-menu">
                    <p className="sidebar-label">MENU</p>

                    {menuItems.map((item) => {
                        const isActive = activeSection
                            ? activeSection === item.name
                            : location.pathname === item.path && item.name !== 'My Orders';

                        return (
                            <button
                                key={item.name}
                                type="button"
                                className={`sidebar-link ${isActive ? 'active' : ''}`}
                                onClick={() => handleNavigation(item.name, item.path)}
                                aria-current={isActive ? 'page' : undefined}
                            >
                                <i className={`bi ${item.icon}`}></i>
                                <span>{item.name}</span>
                            </button>
                        );
                    })}
                </div>

                <div className="sidebar-bottom">
                    <button
                        type="button"
                        className="sidebar-link logout-link"
                        onClick={handleLogout}
                    >
                        <i className="bi bi-box-arrow-left"></i>
                        <span>Log Out</span>
                    </button>

                    <div className="sidebar-version">
                        <span>Quick-bite</span>
                        <span>Campus canteen</span>
                    </div>
                </div>
            </aside>
        </>
    );
}

export default Sidebar;
