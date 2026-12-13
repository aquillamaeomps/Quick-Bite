
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
    const navigate = useNavigate();

    const [identifier, setIdentifier] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('customer');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const accounts = JSON.parse(localStorage.getItem('quickBiteAccounts') || '[]');
        const account = accounts.find((item) =>
            item.username.toLowerCase() === identifier.trim().toLowerCase() ||
            item.email.toLowerCase() === identifier.trim().toLowerCase()
        );

        const accountRole = account?.role === 'student' ? 'customer' : account?.role;
        if (!account || account.password !== password || accountRole !== role) {
            setError(`Invalid ${role} username/email or password. Register a demo account first.`);
            setLoading(false);
            return;
        }

        const user = {
            fullName: account.fullName,
            username: account.username,
            email: account.email,
            role: account.role
        };
        localStorage.setItem('user', JSON.stringify(user));
        navigate(user.role === 'admin' ? '/admin' : '/home');
        setLoading(false);
    };

    return (
        <main className="auth-page">
            <section className="auth-card">

                <div className="auth-brand">
                    <h1>Quick-bite</h1>
                    <p>Order from your campus canteen.</p>
                </div>

                <div className="auth-heading">
                    <h2>Welcome back!</h2>
                    <p>Choose your portal and sign in.</p>
                </div>

                <div className="auth-role-switch" aria-label="Choose account type">
                    <button type="button" className={role === 'customer' ? 'selected' : ''} onClick={() => setRole('customer')} aria-pressed={role === 'customer'}>
                        <i className="bi bi-person"></i> Customer
                    </button>
                    <button type="button" className={role === 'admin' ? 'selected' : ''} onClick={() => setRole('admin')} aria-pressed={role === 'admin'}>
                        <i className="bi bi-shield-lock"></i> Admin
                    </button>
                </div>

                <form onSubmit={handleLogin}>
                    <div className="form-group">
                        <label>Username or Email</label>

                        <div className="input-wrapper">
                            <i className="bi bi-person input-icon"></i>

                            <input
                                type="text"
                                placeholder="Username or email"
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
                                placeholder="Password"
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
                        {loading ? 'Signing in...' : 'Sign in'}

                        {!loading && (
                            <i className="bi bi-arrow-right"></i>
                        )}
                    </button>
                </form>

                <p className="auth-switch">
                    Don't have an account?
                    <Link to="/register"> Create an account</Link>
                </p>

                <div className="auth-footer">
                    QUICK-BITE {role.toUpperCase()} PORTAL
                </div>

            </section>
        </main>
    );
}

export default Login;
