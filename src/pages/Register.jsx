import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Register() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        full_name: '',
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'student'
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');

        if (form.password !== form.confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        if (form.password.length < 8) {
            setError('Password must be at least 8 characters.');
            return;
        }

        setLoading(true);

        const accounts = JSON.parse(localStorage.getItem('quickBiteAccounts') || '[]');
        const duplicate = accounts.some((account) =>
            account.username.toLowerCase() === form.username.trim().toLowerCase() ||
            account.email.toLowerCase() === form.email.trim().toLowerCase()
        );

        if (duplicate) {
            setError('Username or email is already registered in this browser.');
            setLoading(false);
            return;
        }

        accounts.push({
            fullName: form.full_name.trim(),
            username: form.username.trim(),
            email: form.email.trim(),
            password: form.password,
            role: form.role
        });
        localStorage.setItem('quickBiteAccounts', JSON.stringify(accounts));
        alert('Demo account created in this browser. You can now log in.');
        navigate('/login');
        setLoading(false);
    };

    return (
        <main className="auth-page">
            <section className="auth-card register-card">

                <div className="auth-brand">
                    <h1>Quick-bite</h1>
                    <p>Fresh meals. Quick orders.</p>
                </div>

                <div className="auth-heading">
                    <h2>Create your account</h2>
                    <p>Join Quick-byte and order your favorite meals.</p>
                </div>

                <form onSubmit={handleRegister}>
                    <div className="form-group">
                        <label>Account Type</label>
                        <select name="role" value={form.role} onChange={handleChange} className="auth-select">
                            <option value="student">Customer</option>
                            <option value="admin">Admin (demo)</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Full Name</label>
                        <div className="input-wrapper">
                            <i className="bi bi-person input-icon"></i>
                            <input
                                type="text"
                                name="full_name"
                                placeholder="Enter your full name"
                                value={form.full_name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Username</label>
                        <div className="input-wrapper">
                            <i className="bi bi-at input-icon"></i>
                            <input
                                type="text"
                                name="username"
                                placeholder="Create a username"
                                value={form.username}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Email Address</label>
                        <div className="input-wrapper">
                            <i className="bi bi-envelope input-icon"></i>
                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                value={form.email}
                                onChange={handleChange}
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
                                name="password"
                                placeholder="Create a password"
                                value={form.password}
                                onChange={handleChange}
                                required
                            />
                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                            >
                                <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                            </button>
                        </div>
                        <small className="field-hint">Use at least 8 characters.</small>
                    </div>

                    <div className="form-group">
                        <label>Confirm Password</label>
                        <div className="input-wrapper">
                            <i className="bi bi-lock input-icon"></i>
                            <input
                                type={showConfirm ? 'text' : 'password'}
                                name="confirmPassword"
                                placeholder="Confirm your password"
                                value={form.confirmPassword}
                                onChange={handleChange}
                                required
                            />
                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowConfirm(!showConfirm)}
                                aria-label={showConfirm ? 'Hide password' : 'Show password'}
                            >
                                <i className={`bi ${showConfirm ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                            </button>
                        </div>
                    </div>

                    {error && <div className="auth-error">{error}</div>}

                    <button className="auth-submit" type="submit" disabled={loading}>
                        {loading ? 'Creating account...' : 'Create Account'}
                        {!loading && <i className="bi bi-arrow-right"></i>}
                    </button>
                </form>

                <p className="auth-switch">
                    Already have an account?
                    <Link to="/login"> Sign in</Link>
                </p>

                <div className="auth-footer">
                    QUICK-BYTE STUDENT PORTAL
                </div>
            </section>
        </main>
    );
}

export default Register;
