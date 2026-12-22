function FilmCard({ film, onFavori, onSupprimer }) {
  return (
    <div className="card h-100 shadow-sm">
      <img src={film.image} className="card-img-top affiche" alt={film.titre} />
      <div className="card-body">
        <h5 className="card-title fw-bold">{film.titre}</h5>
        <p className="text-muted mb-1">{film.realisateur}</p>
        <p className="mb-1">
          {film.annee} · {film.genre}
        </p>
        <p className="mb-0">⭐ {film.note}/10</p>
      </div>
      <div className="card-footer bg-white border-0 d-flex justify-content-between gap-2 pb-3">
        <button
          type="button"
          className={`btn btn-sm ${film.favori ? "btn-warning" : "btn-outline-secondary"}`}
          onClick={() => onFavori(film.id)}
        >
          {film.favori ? "♥ Retirer" : "♡ Favori"}
        </button>
        <button type="button" className="btn btn-sm btn-danger" onClick={() => onSupprimer(film.id)}>
          🗑 Supprimer
        </button>
      </div>
    </div>
  );
}

export default FilmCard;
