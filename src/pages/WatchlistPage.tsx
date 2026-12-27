import { Typography } from "antd";

const { Title, Paragraph } = Typography;

export function WatchlistPage() {
  return (
    <>
      <Title style={{color: "white"}} level={2}>Watchlist</Title>
      <Paragraph style={{color: "white"}}>Titles you want to watch</Paragraph>
    </>
  );
}