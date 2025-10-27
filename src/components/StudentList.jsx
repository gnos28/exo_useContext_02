import React from "react";
import StudentCard from "./StudentCard.jsx";

const StudentList = ({ students, handleUpdateStudent, searchTerm }) => {
  return (
    <div className="student-list">
      {students.map((eleve) => (
        <StudentCard
          key={eleve.id}
          student={eleve}
          onUpdateStudent={handleUpdateStudent}
          searchTerm={searchTerm}
        />
      ))}
    </div>
  );
};

export default StudentList;
