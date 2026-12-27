import { Typography } from "antd";

const { Title, Paragraph } = Typography;

export function WatchedPage() {
  return (
    <>
      <Title style={{color: "white"}} level={2}>Watched</Title>
      <Paragraph style={{color: "white"}}>Your viewing history</Paragraph>
    </>
  );
}