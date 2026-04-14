import { useState, useEffect, useContext } from "react";
import "./App.css";
import { eleves } from "./assets/listEleves.js";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import StudentList from "./components/StudentList.jsx";
import SearchTermContext from "./context/searchTermContext.jsx";

// Extraire et trier les compétences uniques pour le menu déroulant
const allSkills = [
  ...new Set(eleves.map((student) => student.competences).flat()),
].sort();

function App() {
  const [students, setStudents] = useState(eleves);
  const [skillFilter, setSkillFilter] = useState("");
  const { searchTerm } = useContext(SearchTermContext);

  useEffect(() => {
    let filteredStudents = eleves;

    if (searchTerm) {
      filteredStudents = filteredStudents.filter(
        (student) =>
          student.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
          student.prenom.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    if (skillFilter) {
      filteredStudents = filteredStudents.filter((student) =>
        student.competences.includes(skillFilter),
      );
    }

    setStudents(filteredStudents);
  }, [searchTerm, skillFilter]);

  const handleUpdateStudent = (updatedStudent) => {
    setStudents(
      students.map((student) =>
        student.id === updatedStudent.id ? updatedStudent : student,
      ),
    );
  };

  return (
    <div className="App">
      <Header
        skillFilter={skillFilter}
        setSkillFilter={setSkillFilter}
        allSkills={allSkills}
      />
      <main>
        <StudentList
          students={students}
          handleUpdateStudent={handleUpdateStudent}
        />
      </main>
      <Footer />
    </div>
  );
}

export default App;
