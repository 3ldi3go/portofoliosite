import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import '../css/AuthLinks.css';

// Links die in je NavBar horen: Inloggen/Registreren als je bent uitgelogd, Uitloggen als je bent ingelogd.
// Het zijn gewone <Link>'s, dus ze krijgen automatisch dezelfde stijl als de andere navbar-links.
export default function AuthLinks() {
  const { isIngelogd, loading, user, logout } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [fout, setFout] = useState('');

  async function handleLogout(e) {
    e.preventDefault(); // eerst uitloggen, daarna pas naar /login
    setFout('');
    try {
      await logout(); // verwijdert de cookie via de backend
      navigate('/');
    } catch {
      setFout('Uitloggen is mislukt.');
    }
  }

  // wacht tot bekend is of je bent ingelogd, anders flitsen de verkeerde links even
  if (loading) return null;

  if (!isIngelogd) {
    return (
      <>
        {pathname !== '/login' && (
          <Link to="/login" className="inloggen">
            Inloggen
          </Link>
        )}
        {pathname !== '/registreren' && (
          <Link to="/register" className="registreren">
            Registreren
          </Link>
        )}
      </>
    );
  }

  return (
    <>
      <Link to="/" className="uitloggen" onClick={handleLogout} title={user?.email}>
        Uitloggen
      </Link>
      {fout && (
        <span className="nav-fout" role="alert">
          {fout}
        </span>
      )}
    </>
  );
}