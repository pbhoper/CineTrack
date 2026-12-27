import { Typography } from "antd";

const { Title, Paragraph } = Typography;

export function FavoritesPage() {
  return (
    <>
      <Title style={{color: "white"}} level={2}>Favorites</Title>
      <Paragraph style={{color: "white"}}>Your favorite movies and anime</Paragraph>
    </>
  );
}