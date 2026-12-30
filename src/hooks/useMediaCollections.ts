import {
  useEffect,
  useState
} from "react";
import {
  getStoredArray,
  saveStoredArray
} from "../utils/localStorage.ts";

export function useMediaCollections() {

  const [favorites, setFavorites] = useState<string[]>(() => {
    return  getStoredArray("favorites")
  });

  const [watchlist, setWatchlist] = useState<string[]>(() => {
    return  getStoredArray("watchlist")
  });

  const [watched, setWatched] = useState<string[]>(() => {
    return  getStoredArray("watched")
  });

  useEffect(() => {
    saveStoredArray("favorites", favorites);
  }, [favorites]);

  useEffect(() => {
    saveStoredArray("watchlist", watchlist);
  }, [watchlist]);

  useEffect(() => {
    saveStoredArray("watched", watched);
  }, [watched]);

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

    const isAlreadyWatched = watched.includes(id);

    if (!isAlreadyWatched) {
      setWatchlist((prev) => prev.filter((item) => item !== id));
    }

    setWatched((prev) => {
      if (!isAlreadyWatched) {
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