import { Button, Card, Form, Input, Typography } from "antd";
import { createUserWithEmailAndPassword, signOut } from "firebase/auth";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../../firebase";

const { Title, Text } = Typography;

const Register = ({ onSwitchToLogin }) => {
  const naviagte = useNavigate();
  const goToLogin = () => {
    naviagte("/login");
  };

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      await signOut(auth);
      onSwitchToLogin();
    } catch (err) {
      console.error("Error registering user:", err);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        fontFamily: "Inter, sans-serif",
        background: "linear-gradient(120deg, #e6f0ff, #f9f9fb)",
      }}
    >
      {/* Left Section - Quote/Illustration */}
      <div
        style={{
          flex: 1,
          backgroundColor: "#1E293B",
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          padding: "0 40px",
        }}
      >
        <img
          src="/research_2-removebg-preview.png"
          alt="research"
          style={{
            width: "99%",
            maxWidth: 300,
            marginBottom: 20,
            height: "30%",
          }}
        />
        <Text style={{ fontSize: 18, color: "#e0f2fe", textAlign: "center" }}>
          "Behind every discovery is dedication. <br /> Behind every researcher,{" "}
          <strong>MolVision</strong>."
        </Text>
      </div>

      {/* Right Section - Register Form */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Card
          style={{
            width: 380,
            backgroundColor: "#fff",
            boxShadow: "0 0 20px rgba(0,0,0,0.1)",
            borderRadius: 12,
          }}
          bordered={false}
        >
          <Title
            level={3}
            style={{
              textAlign: "center",
              color: "#1E293B",
              fontWeight: "bold",
              marginBottom: 30,
            }}
          >
            Register
          </Title>
          <Form layout="vertical" onFinish={handleRegister}>
            <Form.Item
              label="Email"
              name="email"
              rules={[{ required: true, message: "Please enter your email" }]}
            >
              <Input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
              />
            </Form.Item>
            <Form.Item
              label="Password"
              name="password"
              rules={[{ required: true, message: "Please enter a password" }]}
            >
              <Input.Password
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
              />
            </Form.Item>
            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                block
                style={{ backgroundColor: "#1E293B" }}
              >
                Register
              </Button>
            </Form.Item>
            <div style={{ textAlign: "center", marginTop: 10 }}>
              <Text type="secondary">
                Already have an account?{" "}
                <a onClick={() => goToLogin()} style={{ color: "#1E293B" }}>
                  Login here
                </a>
              </Text>
            </div>
          </Form>
        </Card>
      </div>
    </div>
  );
};

export default Register;
