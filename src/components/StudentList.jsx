import React from "react";
import StudentCard from "./StudentCard.jsx";

const StudentList = ({ students, handleUpdateStudent }) => {
  return (
    <div className="student-list">
      {students.map((eleve) => (
        <StudentCard
          key={eleve.id}
          student={eleve}
          onUpdateStudent={handleUpdateStudent}
        />
      ))}
    </div>
  );
};

export default StudentList;
