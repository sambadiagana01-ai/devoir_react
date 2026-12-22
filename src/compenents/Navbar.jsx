import { Link, NavLink } from "react-router-dom";

function Navbar({ nombreFavoris }) {
  const classeLien = ({ isActive }) =>
    isActive ? "nav-link text-warning fw-semibold" : "nav-link";

  return (
    <nav className="navbar navbar-expand-md navbar-dark bg-dark">
      <div className="container">
        <Link to="/" className="navbar-brand fw-bold">
          <span className="text-warning">C</span>INÉ+
        </Link>
        <div className="navbar-nav flex-row flex-wrap gap-3">
          <NavLink to="/" className={classeLien}>
            Accueil
          </NavLink>
          <NavLink to="/films" className={classeLien}>
            Films
          </NavLink>
          <NavLink to="/ajouter" className={classeLien}>
            Ajouter
          </NavLink>
          <NavLink to="/favoris" className={classeLien}>
            Favoris <span className="badge text-bg-warning">{nombreFavoris}</span>
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
