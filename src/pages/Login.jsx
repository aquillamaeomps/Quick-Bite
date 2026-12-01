
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API_URL from '../api.js';

function Login() {
    const navigate = useNavigate();

    const [identifier, setIdentifier] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await fetch(`${API_URL}/api/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify({
                    identifier,
                    password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Login failed.');
            }

            localStorage.setItem('user', JSON.stringify(data.user));

            navigate('/home');

        } catch (err) {
            setError(err.message || 'Unable to connect to server.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="auth-page">
            <section className="auth-card">

                <div className="auth-brand">
                    <div className="brand-icon">
                        <i className="bi bi-bag-heart-fill"></i>
                    </div>
                    <h1>Quick-byte</h1>
                    <p>Fresh meals. Quick orders.</p>
                </div>

                <div className="auth-heading">
                    <h2>Welcome back!</h2>
                    <p>Sign in to your account.</p>
                </div>

                <form onSubmit={handleLogin}>
                    <div className="form-group">
                        <label>Username or Email</label>

                        <div className="input-wrapper">
                            <i className="bi bi-person input-icon"></i>

                            <input
                                type="text"
                                placeholder="Enter your username or email"
                                value={identifier}
                                onChange={(e) => setIdentifier(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Password</label>

                        <div className="input-wrapper">
                            <i className="bi bi-lock input-icon"></i>

                            <input
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label={
                                    showPassword
                                        ? 'Hide password'
                                        : 'Show password'
                                }
                            >
                                <i
                                    className={`bi ${
                                        showPassword
                                            ? 'bi-eye-slash'
                                            : 'bi-eye'
                                    }`}
                                ></i>
                            </button>
                        </div>
                    </div>

                    {error && (
                        <div className="auth-error">
                            {error}
                        </div>
                    )}

                    <button
                        className="auth-submit"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? 'Signing in...' : 'Sign In'}

                        {!loading && (
                            <i className="bi bi-arrow-right"></i>
                        )}
                    </button>
                </form>

                <p className="auth-switch">
                    Don't have an account?
                    <Link to="/register"> Create account</Link>
                </p>

                <div className="auth-footer">
                    QUICK-BYTE CUSTOMERS PORTAL
                </div>

            </section>
        </main>
    );
}

export default Login;
