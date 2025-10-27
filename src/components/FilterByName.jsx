import React from "react";

const FilterByName = ({ searchTerm, setSearchTerm }) => {
  return (
    <input
      type="text"
      placeholder="Filtrer par nom ou prénom..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  );
};

export default FilterByName;
