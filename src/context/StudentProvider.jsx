import { useEffect, useState } from "react";
import {
  addStudent,
  deleteStudent,
  getStudents,
  updateStudent,
} from "../services/studentService";
import { StudentContext } from "./StudentContext.jsx";

function StudentProvider({ children }) {
  const [etudiants, setEtudiants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function chargerEtudiants() {
      try {
        const data = await getStudents();
        setEtudiants(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    chargerEtudiants();
  }, []);

  async function ajouterEtudiant(nouvelEtudiant) {
    setError(null);
    try {
      const etudiantAjoute = await addStudent(nouvelEtudiant);
      setEtudiants((anciensEtudiants) => [...anciensEtudiants, etudiantAjoute]);
      return etudiantAjoute;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }

  async function modifierEtudiant(id, etudiantModifie) {
    setError(null);
    try {
      const etudiantMisAJour = await updateStudent(id, etudiantModifie);
      setEtudiants((etudiantsActuels) =>
        etudiantsActuels.map((etudiant) =>
          etudiant.id === id ? etudiantMisAJour : etudiant
        )
      );
      return etudiantMisAJour;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }

  async function supprimerEtudiant(id) {
    setError(null);
    try {
      await deleteStudent(id);
      setEtudiants((etudiantsActuels) =>
        etudiantsActuels.filter((etudiant) => etudiant.id !== id)
      );
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }

  return (
    <StudentContext.Provider
      value={{
        etudiants,
        setEtudiants,
        loading,
        error,
        ajouterEtudiant,
        modifierEtudiant,
        supprimerEtudiant,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export default StudentProvider;
