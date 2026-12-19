import { NavLink } from "react-router";
import Logo from "./Logo.jsx";

function NavBar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="nav-logo">
        <Logo height={48} />
      </NavLink>
      <div className="nav-links">
        <NavLink to="/">All houses</NavLink>
        <NavLink to="/add-house">Add house</NavLink>
        <NavLink to="/inventory">Inventory</NavLink>
        <NavLink to="/search">Search</NavLink>
        <NavLink to="/profile">Profile</NavLink>
        <NavLink to="/help">Help</NavLink>
      </div>
    </nav>
  );
}

export default NavBar;