import { useState } from "react";

const formulaireVide = {
  titre: "",
  realisateur: "",
  annee: "",
  note: "",
  genre: "",
  image: "",
};

const genres = ["Action", "Animation", "Comédie", "Drame", "Horreur", "Romance", "Science-fiction", "Thriller"];

function AjouterFilm({ onAjouter }) {
  const [form, setForm] = useState(formulaireVide);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setMessage("");
  };

  const reinitialiser = () => {
    setForm(formulaireVide);
    setMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // "required" accepte un champ rempli d'espaces : on le refuse ici
    if (!form.titre.trim() || !form.realisateur.trim()) {
      setMessage("Le titre et le réalisateur sont obligatoires.");
      return;
    }
    onAjouter({
      ...form,
      titre: form.titre.trim(),
      realisateur: form.realisateur.trim(),
      annee: Number(form.annee),
      note: Number(form.note),
    });
    setForm(formulaireVide);
    setMessage("Film ajouté avec succès.");
  };

  const champ = (name, label, props) => (
    <>
      <label htmlFor={name} className="form-label">{label} *</label>
      <input
        id={name}
        name={name}
        className="form-control"
        value={form[name]}
        onChange={handleChange}
        required
        {...props}
      />
    </>
  );

  return (
    <div className="row justify-content-center">
      <div className="col-lg-7">
        <h1 className="h2 mb-3">Ajouter un film</h1>
        {message && <div className="alert alert-info">{message}</div>}
        <form className="card card-body shadow-sm" onSubmit={handleSubmit}>
          <div className="mb-3">{champ("titre", "Titre")}</div>
          <div className="mb-3">{champ("realisateur", "Réalisateur")}</div>
          <div className="row">
            <div className="col-sm-6 mb-3">
              {champ("annee", "Année", { type: "number", min: 1888, max: 2100 })}
            </div>
            <div className="col-sm-6 mb-3">
              {champ("note", "Note sur 10", { type: "number", min: 0, max: 10, step: 0.1 })}
            </div>
          </div>
          <div className="mb-3">
            <label htmlFor="genre" className="form-label">Genre *</label>
            <select id="genre" name="genre" className="form-select" value={form.genre} onChange={handleChange} required>
              <option value="">Choisir un genre</option>
              {genres.map((genre) => (
                <option key={genre} value={genre}>{genre}</option>
              ))}
            </select>
          </div>
          <div className="mb-3">{champ("image", "URL de l'affiche", { type: "url", placeholder: "https://..." })}</div>
          <div className="d-flex gap-2">
            <button type="submit" className="btn btn-primary">Enregistrer</button>
            <button type="button" className="btn btn-secondary" onClick={reinitialiser}>Réinitialiser</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AjouterFilm;
