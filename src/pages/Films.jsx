import { useState } from "react";
import FilmList from "../compenents/FilmList";

function Films({ films, onFavori, onSupprimer }) {
  const [recherche, setRecherche] = useState("");

  const resultats = films.filter((film) =>
    film.titre.toLowerCase().includes(recherche.trim().toLowerCase())
  );

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="h2 mb-0">Liste des films</h1>
        <span className="text-muted">{resultats.length} film(s)</span>
      </div>

      <div className="input-group mb-4">
        <span className="input-group-text">🔍</span>
        <input
          type="search"
          className="form-control"
          placeholder="Rechercher un film par son titre..."
          aria-label="Rechercher un film par son titre"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
        {recherche && (
          <button type="button" className="btn btn-outline-secondary" onClick={() => setRecherche("")}>
            Effacer
          </button>
        )}
      </div>

      {resultats.length === 0 ? (
        <p className="alert alert-info">Aucun film trouvé.</p>
      ) : (
        <FilmList films={resultats} onFavori={onFavori} onSupprimer={onSupprimer} />
      )}
    </>
  );
}

export default Films;
