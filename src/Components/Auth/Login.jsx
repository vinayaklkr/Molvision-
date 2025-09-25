import {
  Button,
  Card,
  Checkbox,
  Col,
  Form,
  Input,
  Row,
  Typography,
} from "antd";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../AuthContext";

const { Title, Text, Link } = Typography;

const Login = () => {
  const naviagte = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const { login } = useAuth();

  const handleLogin = async () => {
    try {
      login(email, password);
    } catch (error) {
      alert(error.message);
    }
  };

  const goToRegister = () => {
    naviagte("/register");
  };

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        fontFamily: "'Inter', sans-serif",
        background: "linear-gradient(120deg, #e6f0ff, #f9f9fb)",
      }}
    >
      {/* Left Section - Login Form */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 40,
        }}
      >
        <Card
          style={{
            width: 400,
            backgroundColor: "#ffffff",
            borderRadius: "16px",
            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.05)",
          }}
          bordered={false}
        >
          <Title
            level={3}
            style={{
              textAlign: "center",
              color: "#1E293B",
              marginBottom: 30,
              fontWeight: "bold",
            }}
          >
            Login
          </Title>
          <Form layout="vertical" onFinish={handleLogin}>
            <Form.Item
              label="Email"
              name="email"
              rules={[{ required: true, message: "Please enter your email" }]}
            >
              <Input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </Form.Item>
            <Form.Item
              label="Password"
              name="password"
              rules={[
                { required: true, message: "Please enter your password" },
              ]}
            >
              <Input.Password
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </Form.Item>

            <Form.Item style={{ marginBottom: 8 }}>
              <Row justify="space-between">
                <Col>
                  <Checkbox
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                  >
                    Remember me
                  </Checkbox>
                </Col>
                <Col>
                  <Link style={{ color: "#2084E4" }}>Forgot password?</Link>
                </Col>
              </Row>
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                block
                style={{
                  backgroundColor: "#1e293b",
                  borderRadius: "8px",
                  height: 40,
                }}
              >
                Login
              </Button>
            </Form.Item>

            <div style={{ textAlign: "center", marginTop: 10 }}>
              <Text type="secondary">
                Don’t have an account?{" "}
                <a onClick={() => goToRegister()} style={{ color: "#2084E4" }}>
                  Register
                </a>
              </Text>
            </div>
          </Form>
        </Card>
      </div>

      {/* Right Section - Illustration and Info */}
      <div
        style={{
          flex: 1,
          backgroundColor: "#1E293B",
          color: "#ffffff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 40,
        }}
      >
        <div style={{ textAlign: "center", maxWidth: 400 }}>
          <img
            src="/researchers-removebg-preview.png"
            alt="illustration"
            style={{ width: "99%", height: "10%", marginBottom: 20 }}
          />
          <Title level={3} style={{ color: "#ffffff" }}>
            Welcome To MolVision!
          </Title>
          <Text style={{ color: "#f9f9fb", fontSize: 16 }}>
            Login to continue to your dashboard and manage your projects.
          </Text>
        </div>
      </div>
    </div>
  );
};

export default Login;
