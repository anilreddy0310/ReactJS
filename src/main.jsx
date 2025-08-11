import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './index.css';
import { FavoritesProvider } from "./hooks/FavoritesContext";
import App from "./App";
import { ThemeProvider } from "./context/ThemeContext";


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <BrowserRouter>
  <FavoritesProvider>
    <ThemeProvider>
      <App />
    </ThemeProvider>
    </FavoritesProvider>
  </BrowserRouter>
);
