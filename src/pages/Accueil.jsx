import { Link } from "react-router-dom";

function Accueil({ nombreFilms }) {
  return (
    <div className="text-center py-4">
      <h1 className="fw-bold">Bienvenue sur CINÉ+</h1>
      <p className="lead">Votre petite application de gestion de films.</p>
      <p>
        Nombre de films dans la collection : <strong>{nombreFilms}</strong>
      </p>
      <Link className="btn btn-primary" to="/films">Voir les films</Link>
    </div>
  );
}

export default Accueil;