import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./compenents/Navbar";
import Accueil from "./pages/Accueil";
import Films from "./pages/Films";
import AjouterFilm from "./pages/AjouterFilm";
import Favoris from "./pages/Favoris";
import filmsDeDepart from "./data/films";

function App() {
  const [films, setFilms] = useState(() =>
    filmsDeDepart.map((film) => ({ ...film, favori: false }))
  );
  const ajouterFilm = (nouveauFilm) => {
    setFilms([...films, { ...nouveauFilm, id: Date.now(), favori: false }]);
  };

  const basculerFavori = (id) => {
    setFilms(
      films.map((film) =>
        film.id === id ? { ...film, favori: !film.favori } : film
      )
    );
  };

  const supprimerFilm = (id) => {
    const index = films.findIndex((film) => film.id === id);
    setFilms([...films.slice(0, index), ...films.slice(index + 1)]);
  };

  const nombreFavoris = films.filter((film) => film.favori).length;

  return (
    <BrowserRouter>
      <Navbar nombreFavoris={nombreFavoris} />
      <main className="container py-5 px-3">
        <Routes>
          <Route path="/" element={<Accueil nombreFilms={films.length} />} />
          <Route path="/films" element={<Films films={films} onFavori={basculerFavori} onSupprimer={supprimerFilm} />} />
          <Route path="/ajouter" element={<AjouterFilm onAjouter={ajouterFilm} />} />
          <Route path="/favoris" element={<Favoris films={films} onFavori={basculerFavori} onSupprimer={supprimerFilm} />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
