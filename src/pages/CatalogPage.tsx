import {mockMedia} from "../data/mockMedia.ts";
import MediaCard from "../components/media/MediaCard.tsx";
import "./CatalogPage.css";

export function CatalogPage() {
  return (
    <div className="catalog-page">
      <h1>Catalog</h1>
      <p>Каталог фильмов и аниме</p>

      <div className="media-grid">
      {mockMedia.map((media) => (
        <MediaCard
          key={media.id}
          media={media}
        />
      ))}
      </div>
    </div>
  )
}