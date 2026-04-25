import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Inicio" },
  { to: "/productos", label: "Productos" },
  { to: "/contacto", label: "Contacto" },
];

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar__content">
        <NavLink className="brand" to="/">
          URBAN THREADS
        </NavLink>

        <nav className="nav-menu" aria-label="Principal">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                isActive ? "nav-menu__link nav-menu__link--active" : "nav-menu__link"
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
