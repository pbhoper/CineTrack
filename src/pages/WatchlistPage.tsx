import {Empty, Typography} from "antd";
import {useMediaCollectionsContext} from "../context/MediaCollectionsContext.tsx";
import {mockMedia} from "../data/mockMedia.ts";
import MediaCard from "../components/media/MediaCard.tsx";
import "../styles/media-grid.css";

const { Title, Paragraph } = Typography;

export function WatchlistPage() {

  const {
    watchlist,
  } = useMediaCollectionsContext();

  const watchlistMedia = mockMedia.filter((media) =>
    watchlist.includes(media.id)
  );

  return (
    <>
      <Title style={{color: "white"}} level={2}>Watchlist</Title>
      <Paragraph style={{color: "white"}}>Titles you want to watch</Paragraph>

      <div className="media-grid">
        {watchlistMedia.length === 0 ? (
          <Empty description="Произведений пока нет" />
        ) : (
          watchlistMedia.map((media) => (
            <MediaCard key={media.id} media={media} />
          ))
        )}
      </div>
    </>
  );
}