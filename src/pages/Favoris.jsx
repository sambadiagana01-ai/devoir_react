import FilmList from "../compenents/FilmList";

function Favoris({ films, onFavori, onSupprimer }) {
  const favoris = films.filter((film) => film.favori);

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="h2 mb-0">Mes films favoris</h1>
        <span className="text-muted">{favoris.length} film(s)</span>
      </div>

      {favoris.length === 0 ? (
        <p className="alert alert-info">Aucun film en favori pour le moment.</p>
      ) : (
        <FilmList films={favoris} onFavori={onFavori} onSupprimer={onSupprimer} />
      )}
    </>
  );
}

export default Favoris;
