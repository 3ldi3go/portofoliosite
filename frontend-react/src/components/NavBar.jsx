import { Link, useLocation } from 'react-router-dom';
import AuthLinks from './AuthLinks.jsx';

const LINKS = [
  { to: '/', className: 'home', label: 'Terug naar Home' },
  { to: '/whoami', className: 'wieBenIk', label: 'WhoAmI' },
  { to: '/projecten', className: 'projecten', label: 'Projecten' },
  { to: '/blog', className: 'blog', label: 'Mijn blog' },
  { to: '/contact', className: 'contact', label: 'Contactformulier' },
];

/**
 * Main navigation.
 * - variant "home": the bar used on the home page (class "basic", no "Terug naar Home" link)
 * - default: the bar on the other pages (hides the link to the current page, like the original HTML)
 *
 * Links aan de linkerkant staan de inlog-links (AuthLinks), in het midden de gewone navigatie.
 */
export default function NavBar({ variant }) {
  const { pathname } = useLocation();
  const isHome = variant === 'home';
  const links = LINKS.filter((l) => (isHome ? l.to !== '/' : l.to !== pathname));

  return (
    <nav className="navbar">
      <div className="navbar-auth">
        <AuthLinks />
      </div>
      <div className="navbar-links">
        {links.map((l) => (
          <Link key={l.to} to={l.to} className={l.className}>
            {l.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}