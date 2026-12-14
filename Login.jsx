import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

function Login({ onLogin }) {
    const navigate = useNavigate();
    const location = useLocation();
    const isAdmin = location.pathname === '/admin/login';
    const [identifier, setIdentifier] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleLogin = async (event) => {
        event.preventDefault();
        setError('');
        setLoading(true);

        try {
            await new Promise((resolve) => setTimeout(resolve, 350));
            // Frontend-only demo: keep an identity for route guards, never the password.
            const profile = isAdmin
                ? { name: identifier.trim(), email: `${identifier.trim()}@quickbite.demo`, role: 'admin' }
                : { email: identifier.trim(), name: identifier.trim().split('@')[0] };
            if (onLogin) onLogin(profile);
            else localStorage.setItem('user', JSON.stringify(profile));
            navigate('/home');
        } catch {
            setError('Unable to sign in in this browser.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="auth-page login-page">
            <section className="auth-card">
                <div className="auth-brand">
                    <h1>Quick-bite</h1>
                    <p>{isAdmin ? 'Admin access' : 'Order from your campus canteen.'}</p>
                </div>

                <div className="auth-heading">
                    <h2>{isAdmin ? 'Admin sign in' : 'Welcome back!'}</h2>
                    <p>{isAdmin ? 'Sign in to manage Quick-bite.' : 'Choose your portal and sign in.'}</p>
                </div>

                {!isAdmin && <div className="portal-toggle" role="group" aria-label="Choose a portal">
                    <Link className="portal-option selected" to="/login"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="6" r="3"/><path d="M4.5 17v-1.5a5.5 5.5 0 0 1 11 0V17z"/></svg>Customer</Link>
                    <Link className="portal-option" to="/admin/login"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.5 16 5v4.4c0 4-2.5 6.6-6 8.1-3.5-1.5-6-4.1-6-8.1V5z"/><path d="M10 6.2v4.1M10 13.2h.01"/></svg>Admin</Link>
                </div>}

                <form onSubmit={handleLogin}>
                    <div className="form-group">
                            <label htmlFor="login-identifier">{isAdmin ? 'Admin username' : 'Username or Email'}</label>
                        <div className="input-wrapper">
                            <svg className="input-icon input-icon-svg" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="6" r="3"/><path d="M4.5 17v-1.5a5.5 5.5 0 0 1 11 0V17z"/></svg>
                            <input
                                id="login-identifier"
                                type="text"
                                placeholder={isAdmin ? 'Admin username' : 'Username or email'}
                                autoComplete={isAdmin ? 'username' : 'email'}
                                value={identifier}
                                onChange={(event) => setIdentifier(event.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="login-password">Password</label>
                        <div className="input-wrapper">
                            <svg className="input-icon input-icon-svg" viewBox="0 0 20 20" aria-hidden="true"><rect x="4.5" y="8.5" width="11" height="9" rx="1.8"/><path d="M7 8.5V6a3 3 0 0 1 6 0v2.5"/></svg>
                            <input
                                id="login-password"
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Password"
                                value={password}
                                onChange={(event) => setPassword(event.target.value)}
                                required
                            />
                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword((shown) => !shown)}
                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                            >
                                <svg className="eye-icon" viewBox="0 0 18 12" aria-hidden="true">
                                    <path d="M1 6s3-4.5 8-4.5S17 6 17 6s-3 4.5-8 4.5S1 6 1 6Z" />
                                    <circle cx="9" cy="6" r="2" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {error && <div className="auth-error" role="alert">{error}</div>}

                    <button className="auth-submit" type="submit" disabled={loading}>
                        {loading ? 'Signing in...' : 'Sign in'}
                        {!loading && <span aria-hidden="true">→</span>}
                    </button>
                </form>

                {isAdmin ? (
                    <p className="auth-switch">Customer? <Link to="/login">Go to customer sign in</Link></p>
                ) : (
                    <>
                        <p className="auth-switch">Don't have an account? <Link to="/register">Create an account</Link></p>
                    </>
                )}
                <div className="auth-footer">
                    {isAdmin ? 'QUICK-BITE ADMIN PORTAL' : 'QUICK-BITE CUSTOMER PORTAL'}
                </div>
            </section>
        </main>
    );
}

export default Login;
