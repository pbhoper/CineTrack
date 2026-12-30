import {
  Layout,
  Menu
} from "antd";
import {
  AppstoreOutlined,
  BookOutlined,
  HeartFilled,
  MenuOutlined,
} from "@ant-design/icons";
import {
  Outlet,
  useNavigate,
  useRouterState
} from "@tanstack/react-router";
import type { MenuProps } from "antd";

const {Sider, Content} = Layout;


const items: MenuProps["items"] = [
  {
    key: "catalog",
    icon: <AppstoreOutlined/>,
    label: "Catalog",
  },
  {
    key: "favorites",
    icon: <HeartFilled/>,
    label: "Favorites",
  },
  {
    key: "watchlist",
    icon: <MenuOutlined/>,
    label: "Watchlist",
  },
  {
    key: "watched",
    icon: <BookOutlined/>,
    label: "Watched",
  },
]

export default function AppLayout() {

const navigate = useNavigate();
const pathname = useRouterState({
  select: (state) => state.location.pathname,
});

const selectedKey = pathname === "/" || pathname.startsWith("/title/") ? "catalog" : pathname.slice(1);

  return (
    <Layout style={{minHeight: '100vh', background: "#0f1117",}}>
      <Sider
        width={240}
        style={{background: "#0f1117", color: '#ffffff', padding: '24px 16px', minHeight: "100vh",}}>
        <h1 style={{color: '#ffffff', marginBottom: 32}}>CineTrack</h1>
        <Menu
          mode="inline"
          items={items}
          theme="dark"
          selectedKeys={[selectedKey]}
          onClick={({key}) => {
            navigate({to: key === "catalog" ? "/" : `/${key}` })
          }}
        />
      </Sider>

      <Layout style={{ background: "#0f1117" }}>
        <Content style={{padding: "24px",
          background: "#0f1117",
          color: "#f5f5f5",}}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  )
};