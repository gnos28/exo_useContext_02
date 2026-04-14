import styles from "./StudentCard.module.css";
import { useContext } from "react";
import SearchTermContext from "../context/searchTermContext.jsx";

// Fonction pour surligner le texte correspondant
const HighlightedText = ({ text, highlight }) => {
  if (!highlight.trim()) {
    return <span>{text}</span>;
  }
  const regex = new RegExp(`(${highlight})`, "gi");
  const parts = text.split(regex);
  return (
    <span>
      {parts.map((part, i) =>
        regex.test(part) ? (
          <mark key={i} className={styles.highlight}>
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </span>
  );
};

const StudentCard = ({ student, onUpdateStudent }) => {
  const { nom, prenom, pathPhoto, competences } = student;
  const { searchTerm } = useContext(SearchTermContext);

  const handleCompetenceClick = (competence) => {
    const updatedCompetences = competences.filter((c) => c !== competence);
    onUpdateStudent({ ...student, competences: updatedCompetences });
  };

  return (
    <div className={styles.studentCard}>
      <img src={pathPhoto} alt={`${prenom} ${nom}`} />
      <h2>
        <HighlightedText text={prenom} highlight={searchTerm} />{" "}
        <HighlightedText text={nom} highlight={searchTerm} />
      </h2>
      <div className={styles.competences}>
        {competences.map((competence) => (
          <span
            key={competence}
            className={styles.competence}
            onClick={() => handleCompetenceClick(competence)}
          >
            {competence}
          </span>
        ))}
      </div>
    </div>
  );
};

export default StudentCard;
