import React from "react";
import FilterByName from "./FilterByName.jsx";
import FilterBySkill from "./FilterBySkill.jsx";

const Header = ({
  searchTerm,
  setSearchTerm,
  skillFilter,
  setSkillFilter,
  allSkills,
}) => {
  return (
    <header>
      <h1>Trombinoscope</h1>
      <div className="filters">
        <FilterByName searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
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
