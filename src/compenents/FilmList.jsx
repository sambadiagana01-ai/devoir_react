import FilmCard from "./FilmCard";

function FilmList({ films, onFavori, onSupprimer }) {
  return (
    <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-3">
      {films.map((film) => (
        <div className="col" key={film.id}>
          <FilmCard film={film} onFavori={onFavori} onSupprimer={onSupprimer} />
        </div>
      ))}
    </div>
  );
}

export default FilmList;
