import { useContext } from "react";
import { AnimeContext } from "./AnimeContext.jsx";   // must match file exactly

export const useAnimeContext = () => {
  const context = useContext(AnimeContext);
  if (!context) {
    throw new Error("useAnimeContext must be used inside AnimeProvider");
  }
  return context;
};
