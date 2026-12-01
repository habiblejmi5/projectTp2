import { useContext, useState } from "react";
import StudentCard from "../components/studentCard.jsx";
import StudentForm from "../components/studentform.jsx";
import { StudentContext } from "../context/StudentContext.jsx";
import "./Etudiants.css";

function Etudiants() {
  const {
    etudiants,
    loading,
    error,
    ajouterEtudiant,
    modifierEtudiant,
    supprimerEtudiant,
  } = useContext(StudentContext);
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);
  const [filiereFiltree, setFiliereFiltree] = useState("Tous");
  const [recherche, setRecherche] = useState("");

  async function handleAjouter(nouvelEtudiant) {
    try {
      await ajouterEtudiant(nouvelEtudiant);
    } catch (err) {
      console.error("Erreur lors de l'ajout de l'étudiant", err);
    }
  }

  async function handleSupprimer(id) {
    try {
      await supprimerEtudiant(id);
    } catch (err) {
      console.error("Erreur lors de la suppression de l'étudiant", err);
    }
  }

  async function handleModifier(etudiantModifie) {
    try {
      await modifierEtudiant(etudiantModifie.id, etudiantModifie);
      setEtudiantAModifier(null);
    } catch (err) {
      console.error("Erreur lors de la modification de l'étudiant", err);
    }
  }

  if (loading) return <p>Chargement des étudiants...</p>;
  if (error) return <p>Erreur: {error}</p>;

  const termeRecherche = recherche.trim().toLocaleLowerCase();
  const etudiantsFiltres = etudiants.filter((etudiant) => {
    const correspondAFiliere =
      filiereFiltree === "Tous" || etudiant.filiere === filiereFiltree;
    const correspondARecherche =
      !termeRecherche ||
      [
        etudiant.prenom,
        etudiant.nom,
        etudiant.email,
        etudiant.telephone,
        etudiant.filiere,
        etudiant.groupe,
        etudiant.ville,
      ].some((valeur) => valeur.toLocaleLowerCase().includes(termeRecherche));
    return correspondAFiliere && correspondARecherche;
  });

  return (
    <section className="etudiants-page">
      <h2>Gestion des étudiants</h2>
      <div className="student-actions">
        <input
          type="search"
          aria-label="Rechercher un étudiant"
          placeholder="Rechercher un étudiant..."
          value={recherche}
          onChange={(event) => setRecherche(event.target.value)}
        />
        <select
          aria-label="Filtrer par filière"
          value={filiereFiltree}
          onChange={(event) => setFiliereFiltree(event.target.value)}
        >
          <option value="Tous">Toutes les filières</option>
          <option value="GLSI">GLSI</option>
          <option value="DSI">DSI</option>
          <option value="RSI">RSI</option>
        </select>
      </div>

      <StudentForm
        key={etudiantAModifier ? etudiantAModifier.id : "nouveau"}
        etudiantAModifier={etudiantAModifier}
        onAjouterEtudiant={handleAjouter}
        onModifierEtudiant={handleModifier}
      />

      <main>
        {etudiantsFiltres.length ? (
          etudiantsFiltres.map((etudiant) => (
            <StudentCard
              key={etudiant.id}
              {...etudiant}
              supprimer={() => handleSupprimer(etudiant.id)}
              modifier={() => setEtudiantAModifier(etudiant)}
            />
          ))
        ) : (
          <p className="no-students">Aucun étudiant trouvé.</p>
        )}
      </main>
    </section>
  );
}

export default Etudiants;
