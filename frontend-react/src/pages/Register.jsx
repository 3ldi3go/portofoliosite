import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header.jsx';
import NavBar from '../components/NavBar.jsx';
import { registreer } from '../services/authApi.js';
import '../css/auth.css';

export default function Registreren() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [herhaal, setHerhaal] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (password !== herhaal) {
      setError('De wachtwoorden komen niet overeen.');
      return;
    }

    setLoading(true);
    try {
      await registreer(email, password);
      navigate('/login');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page-auth">
      <Header title="Registreren" />
      <NavBar />

      <main>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="email">E-mailadres</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="password">Wachtwoord</label>
          <input
            id="password"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <small>
            Minimaal 6 tekens, met een hoofdletter, een kleine letter, een cijfer
            en een speciaal teken.
          </small>

          <label htmlFor="herhaal">Herhaal wachtwoord</label>
          <input
            id="herhaal"
            type="password"
            autoComplete="new-password"
            value={herhaal}
            onChange={(e) => setHerhaal(e.target.value)}
            required
          />

          {error && <p className="auth-error" role="alert">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? 'Account aanmaken...' : 'Account aanmaken'}
          </button>

          <p>
            Heb je al een account? <Link to="/login">Log hier in</Link>
          </p>
        </form>
      </main>
    </div>
  );
}