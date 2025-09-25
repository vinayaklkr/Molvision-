import React from "react";
import { CButton } from "../common";
import { Breadcrumb, Layout, Menu } from "antd";
import { Content, Header } from "antd/es/layout/layout";

const AppLayout = (props) => {
  const { header, children } = props;
  return (
    <div>
      <Layout>
        {/* <Header
          style={{
            position: "sticky",
            top: 0,
            zIndex: 1,
            width: "100%",
            display: "flex",
            alignItems: "center",
          }}
        >
          {header}
        </Header> */}
        <Content
          style={
            {
              // padding: "0 48px",
            }
          }
        >
          <div
            style={{
              padding: 24,
              minHeight: "100vh",
              background: "white",
              borderRadius: 1,
            }}
          >
            {children}
          </div>
        </Content>
      </Layout>
    </div>
  );
};

export default AppLayout;
