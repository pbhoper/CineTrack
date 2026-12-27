
type MediaType = "anime" | "movie";

export interface Media {
  id: string;
  title: string;
  description: string;
  type: MediaType;
  year: number;
  genres: string[];
  rating: number;
  poster: string;
}