import type {Media} from "../../types/media.ts";
import {Card, Tag, Typography} from "antd";
import "./MediaCard.css";

const {Title, Text,} = Typography;

interface MediaCardProps {
  media: Media
}

export default function MediaCard({media}: MediaCardProps) {
  return (
    <Card
          className="media-card"
          hoverable
          variant="borderless"
          cover={<img
            draggable={false}
            alt={media.title}
            src={media.poster}
            style={{
              height: 320,
              objectFit: "cover",
            }}
          />
          }
    >
      <div className="media-card-content">
        <div className="media-card-info">
          <Title level={4}>{media.title}</Title>
          <Text>{media.description}</Text>
          <Text strong>{media.rating}/10</Text>
        </div>

        <div className="media-card-tags">
          <Tag className="media-tag">
            {media.type === "anime" ? "Anime" : "Movie"}
          </Tag>

          {media.genres.map((genre) => (
            <Tag key={genre} className="media-tag">
              {genre}
            </Tag>
          ))}
        </div>
      </div>
    </Card>
  )
}