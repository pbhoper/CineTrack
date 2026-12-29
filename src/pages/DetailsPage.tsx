import { useParams } from "@tanstack/react-router";
import { mockMedia } from "../data/mockMedia.ts";
import {Button, Col, Empty, Flex, Row, Tag, Typography} from "antd";
import "./DetailsPage.css";
import {useMediaCollectionsContext} from "../context/MediaCollectionsContext.tsx";

const { Title, Text } = Typography;

export function DetailsPage() {

  const {
    favorites,
    watchlist,
    watched,
    toggleFavorite,
    toggleWatchlist,
    toggleWatched,
    isFavorite,
    isInWatchlist,
    isWatched,
  } = useMediaCollectionsContext();

  const { titleId } = useParams({ from: "/title/$titleId" });
  const media = mockMedia.find((item) => item.id === titleId);

  if (!media) {
    return <Empty className="empty-page" description="Произведение не найдено" />;
  }

  return (
    <div className="details-page">
      <div
        className="details-backdrop"
        style={{ backgroundImage: `url("${media.poster}")` }}
      />

      <div className="details-overlay" />

      <Row gutter={[32, 24]} className="details-content">
        <Col xs={24} md={8} className="details-poster-column">
          <img
            className="details-poster"
            src={media.poster}
            alt={media.title}
          />
        </Col>

        <Col xs={24} md={16} className="details-info">
          <Title level={1} className="details-title">
            {media.title}
          </Title>

          <Flex gap="small" wrap>
            <Button type="primary" onClick={() => toggleFavorite(media.id)}>{isFavorite(media.id) ? "In Favorites" : "Add to Favorite"}</Button>
            <Button type="primary" onClick={() => toggleWatchlist(media.id)}>{isInWatchlist(media.id) ? "In Watchlist" : "Add to Watchlist"}</Button>
            <Button type="primary" onClick={() => toggleWatched(media.id)}>{isWatched(media.id) ? "Watched" : "Add to Watched"}</Button>
          </Flex>

          <div className="details-meta">
            <Text>{media.year}</Text>
            <Text strong>{media.rating}/10</Text>
            <Tag className="details-type">
              {media.type === "anime" ? "Anime" : "Movie"}
            </Tag>
          </div>

          <Text className="details-description">
            {media.description}
          </Text>

          <div className="details-tags">
            {media.genres.map((genre) => (
              <Tag key={genre}>{genre}</Tag>
            ))}
          </div>
        </Col>
      </Row>
    </div>
  );
}