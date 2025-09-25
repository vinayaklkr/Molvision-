import { Layout, Menu, Typography } from "antd";
import {
  HomeOutlined,
  LogoutOutlined,
  SearchOutlined,
  AimOutlined,
} from "@ant-design/icons";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../AuthContext";

const { Header, Content } = Layout;
const { Title } = Typography;

export default function LandingPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout().then(() => navigate("/login"));
  };

  const handleMenuClick = ({ key }) => {
    if (key === "logout") handleLogout();
    else navigate(key);
  };

  return (
    <Layout style={{ minHeight: "100vh", background: "#f0f9ff" }}>
      <Header
        style={{
          position: "fixed",
          zIndex: 1,
          width: "100%",
          backgroundColor: "#1E293B",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0 40px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <img
            src="/watermark-removebg-preview.png"
            alt="MolVision Logo"
            style={{ height: 40 }}
          />
          <Title level={3} style={{ color: "#fff", margin: 0 }}>
            MolVision
          </Title>
        </div>

        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[location.pathname]}
          style={{ backgroundColor: "transparent" }}
          onClick={handleMenuClick}
        >
          <Menu.Item key="/" icon={<HomeOutlined />}>
            Home
          </Menu.Item>
          <Menu.Item key="/compound" icon={<SearchOutlined />}>
            Compound Search
          </Menu.Item>
          <Menu.Item key="/target-search" icon={<AimOutlined />}>
            Target Search
          </Menu.Item>
          <Menu.Item
            key="logout"
            icon={<LogoutOutlined />}
            style={{ marginLeft: 30, color: "#f87171" }}
          >
            Logout
          </Menu.Item>
        </Menu>
      </Header>

      <Content
        style={{
          padding: "120px 50px 50px",
          minHeight: "100vh",
          background: "linear-gradient(to right, #dbeafe, #eff6ff)",
          overflowY: "auto",
        }}
      >
        <Outlet />
      </Content>
    </Layout>
  );
}
