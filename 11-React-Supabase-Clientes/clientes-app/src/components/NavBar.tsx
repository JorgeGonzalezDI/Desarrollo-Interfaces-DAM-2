import { NavLink } from 'react-router-dom';

// Barra de navegación con Bootstrap. NavLink añade la clase "active" a la página en la que estás.
const links = [
  { to: '/clients', label: 'Ver clientes' },
  { to: '/new-client', label: 'Añadir clientes' },
  { to: '/about', label: 'About' },
];

const NavBar: React.FC = () => (
  <nav className="navbar navbar-expand navbar-dark bg-dark px-3" aria-label="Navegación principal">
    <span className="navbar-brand">Clientes App</span>
    <ul className="navbar-nav flex-wrap">
      {links.map((link) => (
        <li className="nav-item" key={link.to}>
          <NavLink to={link.to} className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
            {link.label}
          </NavLink>
        </li>
      ))}
    </ul>
  </nav>
);

export default NavBar;
