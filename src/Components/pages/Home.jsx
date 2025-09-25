

import { Tabs } from "antd";
import React, { useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase"; 
import { Compounds } from "../CompoundSearch";
import { AppLayout } from "../layouts";
import { Target } from "../TargetSearch";
import CompoundSearch from "../CompoundSearch/CompoundSearch";

const Home = () => {
  const [activeKey, setActiveKey] = useState("compound-search");

  const onChange = (key) => {
    setActiveKey(key);
  };

  return (
    <div>
      <AppLayout>
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            marginBottom: "1rem",
          }}
        >
          <button onClick={() => signOut(auth)}>Logout</button>
        </div>
        <Tabs
          type="card"
          onChange={onChange}
          activeKey={activeKey}
          items={[
            {
              key: "compound-search",
              label: "Compound Search",
              children: <CompoundSearch />,
            },
            {
              key: "target-search",
              label: "Target Search",
              children: <Target />,
            },
          ]}
        />
      </AppLayout>
    </div>
  );
};

export default Home;
