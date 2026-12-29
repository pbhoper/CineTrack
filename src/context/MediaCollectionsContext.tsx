import { createContext, useContext } from "react";
import type { ReactNode } from "react";
import { useMediaCollections } from "../hooks/useMediaCollections.ts";

type MediaCollections = ReturnType<typeof useMediaCollections>;

const MediaCollectionsContext = createContext<MediaCollections | null>(null);

export function useMediaCollectionsContext() {
  const context = useContext(MediaCollectionsContext);

  if (!context) {
    throw new Error(
      "useMediaCollectionsContext must be used within MediaCollectionsProvider"
    );
  }

  return context;
}

export function MediaCollectionsProvider({ children }: { children: ReactNode }) {
  const mediaCollections = useMediaCollections();

  return (
    <MediaCollectionsContext.Provider value={mediaCollections}>
      {children}
    </MediaCollectionsContext.Provider>
  );
}
