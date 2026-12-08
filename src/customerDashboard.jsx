
import React from 'react';
import { useNavigate } from 'react-router-dom';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './style/customerDashboard.css';

function CustomerDashboard() {
    const navigate = useNavigate();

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
                        <small>QUICK-BITE CANTEEN</small>

                        <h1>
                            Good food.<br />
                            Less waiting.
                        </h1>

                        <button
                            className="banner-button"
                            onClick={() => navigate('/food-menu')}
                        >
                            Browse the menu
                            <i className="bi bi-arrow-right"></i>
                        </button>
                    </div>
                </section>

                <section className="dashboard-section">
                    <div className="dashboard-section-heading">
                        <h2>Welcome to Quick-bite!</h2>
                        <p>Ready to order something?</p>
                    </div>

                </section>

                <footer className="dashboard-footer">
                    <strong>Quick-bite</strong>
                    <p>A simple way to order from the campus canteen.</p>
                </footer>

            </div>
        </main>
    );
}

export default CustomerDashboard;
