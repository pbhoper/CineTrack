import { useState } from "react";

export function useMediaCollections() {

  const [favorites, setFavorites] = useState<string[]>([]);
  const [watchlist, setWatchlist] = useState<string[]>([]);
  const [watched, setWatched] = useState<string[]>([]);

  function toggleFavorite(id: string) {
    setFavorites((prev) => {
      if (!prev.includes(id)) {
        return [...prev, id];
      }
      return prev.filter((item) => item !== id);
    });
  }

  function toggleWatchlist(id: string) {
    setWatchlist((prev) => {
      if (!prev.includes(id)) {
        return [...prev, id];
      }
      return prev.filter((item) => item !== id);
    });
  }

  function toggleWatched(id: string) {
    setWatched((prev) => {
      if (!prev.includes(id)) {
        return [...prev, id];
      }
      return prev.filter((item) => item !== id);
    });
  }

  function isFavorite(id: string) {
    return favorites.includes(id);
  }

  function isInWatchlist(id: string) {
    return watchlist.includes(id);
  }

  function isWatched(id: string) {
    return watched.includes(id);
  }

  return {
    favorites,
    watchlist,
    watched,
    toggleFavorite,
    toggleWatchlist,
    toggleWatched,
    isFavorite,
    isInWatchlist,
    isWatched,
  };
}