import React, { useContext } from "react";
import SearchTermContext from "../context/searchTermContext.jsx";

const FilterByName = () => {
  const { searchTerm, changeSearchTerm } = useContext(SearchTermContext);

  return (
    <input
      type="text"
      placeholder="Filtrer par nom ou prénom..."
      value={searchTerm}
      onChange={(e) => changeSearchTerm(e.target.value)}
    />
  );
};

export default FilterByName;
