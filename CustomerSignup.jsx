import { useState } from 'react';

const AUTH_API = 'http://localhost:5000/api/auth';

export function CustomerSignup({ onSignup, onSwitchToLogin }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${AUTH_API}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          password,
          role: 'customer',
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Registration failed');

      onSignup(data.user);
    } catch (err) {
      setError(err.message || 'Unable to register account');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section style={{ maxWidth: '420px', margin: '1.5rem auto', padding: '1.25rem', border: '1px solid #ccc' }}>
      <h2>Customer Sign Up</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '0.75rem' }}>
          <label style={{ display: 'block', marginBottom: '0.25rem' }}>Full Name</label>
          <input
            type="text"
            required
            placeholder="Maria Santos"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={loading}
            style={{ width: '100%', padding: '0.45rem' }}
          />
        </div>

        <div style={{ marginBottom: '0.75rem' }}>
          <label style={{ display: 'block', marginBottom: '0.25rem' }}>Email</label>
          <input
            type="email"
            required
            placeholder="maria@quickbite.ph"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
            style={{ width: '100%', padding: '0.45rem' }}
          />
        </div>

        <div style={{ marginBottom: '0.75rem' }}>
          <label style={{ display: 'block', marginBottom: '0.25rem' }}>Password</label>
          <input
            type="password"
            required
            placeholder="At least 6 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
            style={{ width: '100%', padding: '0.45rem' }}
          />
        </div>

        <div style={{ marginBottom: '0.75rem' }}>
          <label style={{ display: 'block', marginBottom: '0.25rem' }}>Confirm Password</label>
          <input
            type="password"
            required
            placeholder="Re-enter password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            disabled={loading}
            style={{ width: '100%', padding: '0.45rem' }}
          />
        </div>

        {error && (
          <p role="alert" style={{ color: '#d32f2f', marginBottom: '0.75rem' }}>
            {error}
          </p>
        )}

        <button type="submit" disabled={loading}>
          {loading ? 'Creating Account...' : 'Create Account'}
        </button>
      </form>

      <div style={{ marginTop: '1rem', fontSize: '0.9rem' }}>
        <button type="button" onClick={onSwitchToLogin}>
          Back to Customer Login
        </button>
      </div>
    </section>
  );
}