import { useState } from 'react';

const AUTH_API = 'http://localhost:5000/api/auth';

export function CustomerLogin({ onLogin, onSwitchToSignup, onSwitchToAdminLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch(`${AUTH_API}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          password,
          expectedRole: 'customer',
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');

      onLogin(data.user);
    } catch (err) {
      setError(err.message || 'Unable to sign in');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section style={{ maxWidth: '420px', margin: '1.5rem auto', padding: '1.25rem', border: '1px solid #ccc' }}>
      <h2>Customer Sign In</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '0.75rem' }}>
          <label style={{ display: 'block', marginBottom: '0.25rem' }}>Email</label>
          <input
            type="email"
            required
            placeholder="juan@quickbite.ph"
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
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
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
          {loading ? 'Signing in...' : 'Sign In as Customer'}
        </button>
      </form>

      <div style={{ marginTop: '1rem', fontSize: '0.9rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <button type="button" onClick={onSwitchToSignup}>
          Create Customer Account
        </button>
        <button type="button" onClick={onSwitchToAdminLogin}>
          Admin Login
        </button>
      </div>
    </section>
  );
}