import { Empty, Typography} from "antd";
import { useMediaCollectionsContext } from "../context/MediaCollectionsContext.tsx";
import { mockMedia } from "../data/mockMedia.ts";
import MediaCard from "../components/media/MediaCard.tsx";
import "../styles/media-grid.css";

const { Title, Paragraph } = Typography;

export function FavoritesPage() {

  const {
    favorites
  } = useMediaCollectionsContext();

  const favoriteMedia = mockMedia.filter((media) =>
    favorites.includes(media.id)
  );

      return (
    <>
      <Title style={{color: "white"}} level={2}>Favorites</Title>
      <Paragraph style={{color: "white"}}>Your favorite movies and anime</Paragraph>

      <div className="media-grid">
        {favoriteMedia.length === 0 ? (
          <Empty description="Произведений пока нет" />
        ) : (
          favoriteMedia.map((media) => (
            <MediaCard key={media.id} media={media} />
          ))
        )}
      </div>
    </>
  );
}