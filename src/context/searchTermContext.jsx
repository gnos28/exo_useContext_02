// src/context/SearchTermContext.jsx
import { createContext, useState } from "react";

const SearchTermContext = createContext();

export const SearchTermProvider = ({ children }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const changeSearchTerm = (newSearchTerm) => {
    setSearchTerm(newSearchTerm);
  };

  return (
    <SearchTermContext.Provider value={{ searchTerm, changeSearchTerm }}>
      {children}
    </SearchTermContext.Provider>
  );
};

export default SearchTermContext;
