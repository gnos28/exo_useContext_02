import React from "react";

const FilterBySkill = ({ skillFilter, setSkillFilter, allSkills }) => {
  return (
    <select
      value={skillFilter}
      onChange={(e) => setSkillFilter(e.target.value)}
    >
      <option value="">Toutes les compétences</option>
      {allSkills.map((skill) => (
        <option key={skill} value={skill}>
          {skill}
        </option>
      ))}
    </select>
  );
};

export default FilterBySkill;
