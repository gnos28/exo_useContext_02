import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { SearchTermProvider } from "./context/searchTermContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <SearchTermProvider>
      <App />
    </SearchTermProvider>
  </StrictMode>,
);
