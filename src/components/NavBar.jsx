import { NavLink } from "react-router";
import CartWidget from "./CartWidget.jsx";
import logo from "../assets/logo2.png";
import "../css/navBar.css";

const NavBar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <NavLink to="/" className="logo-link">
            <img src={logo} alt="Logo de la tienda" className="logo-img" />
          </NavLink>
        </div>

        <ul className="navbar-menu">
          <li>
            <NavLink to="/" className="navbar-link">
              Inicio
            </NavLink>
          </li>
          <li>
            <NavLink to="/articles" className="navbar-link">
              Artículos Religiosos
            </NavLink>
          </li>
          <li>
            <NavLink to="/aboutus" className="navbar-link">
              Sobre Nosotros
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className="navbar-link">
              Contacto
            </NavLink>
          </li>
        </ul>

        <CartWidget />
      </div>
    </nav>
  );
};

export default NavBar;
