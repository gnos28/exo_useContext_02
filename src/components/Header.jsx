import React from "react";
import FilterByName from "./FilterByName.jsx";
import FilterBySkill from "./FilterBySkill.jsx";

const Header = ({ skillFilter, setSkillFilter, allSkills }) => {
  return (
    <header>
      <h1>Trombinoscope</h1>
      <div className="filters">
        <FilterByName />
        <FilterBySkill
          skillFilter={skillFilter}
          setSkillFilter={setSkillFilter}
          allSkills={allSkills}
        />
      </div>
    </header>
  );
};

export default Header;
