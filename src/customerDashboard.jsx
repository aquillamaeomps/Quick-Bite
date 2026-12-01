
import React from 'react';
import { useNavigate } from 'react-router-dom';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './style/customerDashboard.css';

function CustomerDashboard() {
    const navigate = useNavigate();

    const dashboardItems = [
        {
            icon: 'bi bi-egg-fried',
            title: 'Food Menu',
            description: 'Check out the available meals, snacks, and drinks.',
            button: 'Browse Menu',
            path: '/food-menu'
        },
        {
            icon: 'bi bi-cart-plus-fill',
            title: 'My Cart',
            description: 'Review your selected food before placing an order.',
            button: 'View Cart',
            path: '/cart'
        },
        {
            icon: 'bi bi-receipt',
            title: 'My Queue Number',
            description: 'Check your queue number and order progress.',
            button: 'Check Queue',
            path: '/queue-number'
        },
        {
            icon: 'bi bi-file-earmark-text',
            title: 'Order History',
            description: 'See your previous and completed orders.',
            button: 'View History',
            path: '/order-history'
        }
    ];

    return (
        <main className="dashboard-main">

            <header className="dashboard-topbar">
                <div>
                    <p className="topbar-label">CUSTOMER PORTAL</p>
                    <h2>Dashboard</h2>
                </div>

                <div className="topbar-profile">
                    <div className="profile-avatar">
                        <i className="bi bi-person-fill"></i>
                    </div>
                </div>
            </header>

            <div className="dashboard-content">

                <section className="dashboard-banner">
                    <div className="banner-content">
                        <small>YOUR CAMPUS FOOD STOP</small>

                        <h1>
                            Good food.<br />
                            Less waiting.
                        </h1>

                        <p>
                            Hungry during your break? Order your
                            favorite canteen meals without waiting
                            in long lines.
                        </p>

                        <button
                            className="banner-button"
                            onClick={() => navigate('/food-menu')}
                        >
                            Explore Menu
                            <i className="bi bi-arrow-right"></i>
                        </button>
                    </div>

                    <div className="banner-icon">
                        🍔
                    </div>
                </section>

                <section className="dashboard-section">
                    <div className="dashboard-section-heading">
                        <h2>Welcome to Quick Byte!</h2>
                        <p>What would you like to do today?</p>
                    </div>

                    <div className="dashboard-cards">
                        {dashboardItems.map((item) => (
                            <div
                                key={item.title}
                                className="dashboard-card"
                            >
                                <div className="dashboard-card-icon">
                                    <i className={item.icon}></i>
                                </div>

                                <h3>{item.title}</h3>

                                <p>{item.description}</p>

                                <button
                                    onClick={() => navigate(item.path)}
                                >
                                    {item.button}
                                    <i className="bi bi-arrow-right"></i>
                                </button>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="dashboard-reminder">
                    <div>
                        <h3>Enjoy your break!</h3>
                        <p>
                            Order ahead and spend less time
                            waiting in the canteen.
                        </p>
                    </div>

                    <button onClick={() => navigate('/food-menu')}>
                        Order Now
                        <i className="bi bi-arrow-right"></i>
                    </button>
                </section>

                <footer className="dashboard-footer">
                    <strong>quick byte.</strong>
                    <p>Good food, less waiting. Made for campus life.</p>
                </footer>

            </div>
        </main>
    );
}

export default CustomerDashboard;
