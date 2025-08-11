import React, { createContext, useContext, useEffect, useState } from "react";

const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(stored);
  }, []);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (user) => {
    setFavorites((prev) => {
      const exists = prev.find((fav) => fav.login.uuid === user.login.uuid);
      if (exists) {
        return prev.filter((fav) => fav.login.uuid !== user.login.uuid);
      } else {
        return [...prev, user];
      }
    });
  };

  const isFavorite = (userId) => {
    return favorites.some((fav) => fav.login.uuid === userId);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => useContext(FavoritesContext);
