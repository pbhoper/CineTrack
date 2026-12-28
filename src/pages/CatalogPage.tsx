import {mockMedia} from "../data/mockMedia.ts";
import MediaCard from "../components/media/MediaCard.tsx";
import "./CatalogPage.css";
import {useState} from "react";
import {Empty, Input, Segmented, Select, ConfigProvider} from "antd";

export function CatalogPage() {

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedGenre, setSelectedGenre] = useState("All genres");

  const filteredMedia = mockMedia.filter((media) =>
    media.title.toLowerCase().includes(searchQuery.toLowerCase())
    && (selectedType === "All" || media.type === selectedType.toLowerCase())
    && (selectedGenre === "All genres" || media.genres.includes(selectedGenre))
  );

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

  return (
    <div className="catalog-page">
      <h1>Catalog</h1>
      <p>Каталог фильмов и аниме</p>

      <div className="catalog-toolbar">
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
        {filteredMedia.length > 0 ? (
          filteredMedia.map((media) => (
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