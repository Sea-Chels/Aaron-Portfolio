import React from 'react';
import { Link } from 'react-router';
import '../styles/nav.css';
import logo from '../media/logo.webp';

const links = [
  { to: '/', label: 'Home' },
  { to: '/works', label: 'Works' },
  { to: '/story', label: 'Story' },
  { to: '/contact', label: 'Contact' },
];

const TopNav = () => (
  <header className="full-topbar">
    <Link to="/">
      <img src={logo} alt="Spud MD home" />
    </Link>
    <nav className="top-nav-links" aria-label="Main">
      {links.map(({ to, label }) => (
        <Link key={to} className="top-nav-item" to={to}>
          {label}
        </Link>
      ))}
    </nav>
  </header>
);

export default TopNav;
