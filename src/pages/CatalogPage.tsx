import { mockMedia } from "../data/mockMedia.ts";
import MediaCard from "../components/media/MediaCard.tsx";
import "./CatalogPage.css";
import { useState } from "react";
import {
  Empty,
  Input,
  Segmented,
  Select,
  ConfigProvider
} from "antd";
import "../styles/media-grid.css";

export function CatalogPage() {

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedGenre, setSelectedGenre] = useState("All genres");
  const [sortOrder , setSortOrder] = useState("rating-desc");

  const filteredMedia = mockMedia.filter((media) =>
    media.title.toLowerCase().includes(searchQuery.toLowerCase())
    && (selectedType === "All" || media.type === selectedType.toLowerCase())
    && (selectedGenre === "All genres" || media.genres.includes(selectedGenre))
  );

  const sortedMedia = [...filteredMedia].sort((a, b) => {
     if (sortOrder === "rating-desc") {
     return  b.rating - a.rating
    } else if(sortOrder === "rating-asc") {
       return  a.rating - b.rating
     } else if(sortOrder === "year-desc") {
       return b.year - a.year
     } else if(sortOrder === "year-asc") {
       return a.year - b.year
     } else if(sortOrder === "title-asc") {
       return a.title.localeCompare(b.title)
     } else {
       return 0
     }
  })

  const availableGenres = Array.from(
    new Set(mockMedia.flatMap((media) => media.genres))
  );


  const genreOptions = [
    { value: "All genres", label: "All genres" },
    ...availableGenres.map((genre) => ({
      value: genre,
      label: genre,
    })),
  ];

  const sortOptions = [
    { value: "rating-desc", label: "Rating: highest first" },
    { value: "rating-asc", label: "Rating: lowest first" },
    { value: "year-desc", label: "Year: newest first" },
    { value: "year-asc", label: "Year: oldest first" },
    { value: "title-asc", label: "Title: A–Z" }
  ]

  return (
    <div className="catalog-page">
      <h1>Catalog</h1>
      <p>Каталог фильмов и аниме</p>

      <div className="catalog-toolbar">
        <Select
          value={sortOrder}
          options={sortOptions}
          onChange={(value) => setSortOrder(value)}
        />
        <Input
          className="catalog-search"
          placeholder="Поиск..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <ConfigProvider
          theme={{
            token: {
              colorBgContainer: "#1c2029",
              colorBgElevated: "#1c2029",
              colorText: "#e5e7eb",
              colorTextPlaceholder: "#8b95a5",
              colorBorder: "#303642",
              colorPrimary: "#1677ff",
            },
            components: {
              Select: {
                selectorBg: "#1c2029",
                activeBorderColor: "#1677ff",
                hoverBorderColor: "#64748b",
                optionActiveBg: "#252b38",
                optionSelectedBg: "#1677ff",
                optionSelectedColor: "#ffffff",
              },
            },
          }}
        >
          <Select
            showSearch={{ optionFilterProp: "label" }}
            value={selectedGenre}
            options={genreOptions}
            onChange={(value) => setSelectedGenre(value)}
          />
        </ConfigProvider>

        <Segmented<string>
          className="catalog-type-filter"
          options={["All", "Anime", "Movie"]}
          value={selectedType}
          onChange={(value) => setSelectedType(value)}
        />
      </div>

      <div className="media-grid">
        {sortedMedia.length > 0 ? (
          sortedMedia.map((media) => (
            <MediaCard
              key={media.id}
              media={media}
            />
          ))
        ) : (
          <Empty description={
            <span style={{color: 'white'}}>Ничего не найдено</span>
          }/>
        )}
      </div>
    </div>
  )
}