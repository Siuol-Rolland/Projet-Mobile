import React, { createContext, useContext, useState } from 'react';

const FavContext = createContext();

export function FavProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  const addToFav = (place) => {
    setFavorites((prev) => {
      if (!prev.find((p) => p.geometry?.location?.lat === place.geometry?.location?.lat && p.geometry?.location?.lng === place.geometry?.location?.lng)) {
        return [...prev, place];
      }
      return prev;
    });
  };

  const removeFromFav = (place) => {
    setFavorites((prev) => prev.filter((p) => !(p.geometry?.location?.lat === place.geometry?.location?.lat && p.geometry?.location?.lng === place.geometry?.location?.lng)));
  };

  const isFav = (place) => {
    return favorites.some((p) => p.geometry?.location?.lat === place.geometry?.location?.lat && p.geometry?.location?.lng === place.geometry?.location?.lng);
  };

  return (
    <FavContext.Provider value={{ favorites, addToFav, removeFromFav, isFav }}>
      {children}
    </FavContext.Provider>
  );
}

export function useFav() {
  return useContext(FavContext);
}

export default FavProvider; 