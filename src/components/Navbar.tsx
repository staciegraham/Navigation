import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar: React.FC = () => {
  return (
    <header className="navbar">
      <div className="navbar__brand">Cable </div>
      <nav className="navbar__links">
        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          Home
        </NavLink>
        <NavLink
          to="/history"
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          History
        </NavLink>
        <NavLink
          to="/impact"
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          Impact
        </NavLink>
      </nav>
    </header>
  );
};

export default Navbar;