
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../src/style/sidebar.css';

function Sidebar({ activeSection, onNavigate }) {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    const menuItems = [
        { name: 'Dashboard', icon: 'bi-grid' },
        { name: 'Food Menu', icon: 'bi-cup-hot' },
        { name: 'My Cart', icon: 'bi-cart3' },
        { name: 'My Orders', icon: 'bi-receipt' },
        { name: 'Order History', icon: 'bi-clock-history' }
    ];

    const handleNavigation = (name) => {
        if (onNavigate) {
            onNavigate(name);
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
                className="sidebar-menu-toggle"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle sidebar"
                aria-expanded={isOpen}
            >
                <i className={`bi ${isOpen ? 'bi-x-lg' : 'bi-list'}`}></i>
            </button>

            <div
                className={`sidebar-overlay ${isOpen ? 'overlay-open' : ''}`}
                onClick={() => setIsOpen(false)}
            />

            <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
                <div className="sidebar-brand">
                    <div className="sidebar-logo">
                        <i className="bi bi-cup-hot-fill"></i>
                    </div>

                    <div>
                        <h2>Quick-byte</h2>
                        <span>CUSTOMER PORTAL</span>
                    </div>
                </div>

                <div className="sidebar-menu">
                    <p className="sidebar-label">MENU</p>

                    {menuItems.map((item) => (
                        <button
                            key={item.name}
                            type="button"
                            className={`sidebar-link ${
                                activeSection === item.name ? 'active' : ''
                            }`}
                            onClick={() => handleNavigation(item.name)}
                        >
                            <i className={`bi ${item.icon}`}></i>
                            <span>{item.name}</span>
                        </button>
                    ))}
                </div>

                <div className="sidebar-account">
                    <p className="sidebar-label">ACCOUNT</p>

                    <button
                        type="button"
                        className={`sidebar-link ${
                            activeSection === 'My Profile' ? 'active' : ''
                        }`}
                        onClick={() => handleNavigation('My Profile')}
                    >
                        <i className="bi bi-person"></i>
                        <span>My Profile</span>
                    </button>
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
                        <span>Quick-byte</span>
                        <span>Student Version</span>
                    </div>
                </div>
            </aside>
        </>
    );
}

export default Sidebar;
