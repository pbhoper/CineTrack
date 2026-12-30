import {Empty, Typography} from "antd";
import {useMediaCollectionsContext} from "../context/MediaCollectionsContext.tsx";
import {mockMedia} from "../data/mockMedia.ts";
import MediaCard from "../components/media/MediaCard.tsx";
import "../styles/media-grid.css";

const { Title, Paragraph } = Typography;

export function WatchedPage() {

  const {
    watched
  } = useMediaCollectionsContext();

  const watchedMedia = mockMedia.filter((media) =>
    watched.includes(media.id)
  );

  return (
    <>
      <Title style={{color: "white"}} level={2}>Watched</Title>
      <Paragraph style={{color: "white"}}>Your viewing history</Paragraph>

      <div className="media-grid">
        {watchedMedia.length === 0 ? (
          <Empty description="Произведений пока нет" />
        ) : (
          watchedMedia.map((media) => (
            <MediaCard key={media.id} media={media} />
          ))
        )}
      </div>
    </>
  );
}