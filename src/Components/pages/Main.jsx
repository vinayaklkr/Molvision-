import { Card, Col, Row, Typography } from "antd";

const { Title, Paragraph } = Typography;

const Main = () => {
  return (
    <>
      <div style={{ textAlign: "center" }}>
        <img
          src="/watermark-removebg-preview.png"
          alt="MolVision Research"
          style={{ width: "220px", marginBottom: 0, marginTop: -50 }}
        />
        <Title level={2} style={{ color: "#1E293B", fontWeight: 700 }}>
          {"Explore. Discover. Innovate."}
        </Title>
        <Paragraph
          style={{
            fontSize: 18,
            maxWidth: 800,
            margin: "auto",
            color: "#334155",
          }}
        >
          <strong>MolVision</strong> empowers researchers with a seamless
          interface to perform compound and target-based molecular searches.
          Dive deep into data-driven discovery and accelerate your scientific
          breakthroughs with precision tools tailored for modern research.
        </Paragraph>
      </div>

      <div style={{ marginTop: 30 }}>
        <Row gutter={[32, 32]}>
          <Col xs={24} md={12}>
            <Card
              style={{
                borderRadius: "16px",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.15)",
                background: "linear-gradient(135deg, #f0f6ff, #f8fbff)",
              }}
            >
              <Title level={3} style={{ color: "#1e293b" }}>
                <b>Compound Search</b>
              </Title>
              <p style={{ color: "#1e293b" }}>
                The Compound Search feature allows users to draw any molecular
                structure using an embedded <b>Marvin.js</b> chemical editor,
                which provides an easy-to-use canvas for building custom
                molecules with atoms, bonds, rings, and more. Once the structure
                is drawn, users can choose between two powerful search options.
                The <b>Exact Search</b> retrieves results that exactly match the
                drawn chemical structure, making it ideal for those looking for
                a specific compound. On the other hand, the{" "}
                <b>Similar Search</b> returns compounds that are structurally
                similar to the drawn molecule, which is especially useful for
                exploring related compounds or finding alternatives during
                research.
              </p>

              <Row gutter={16}>
                <Col span={12}></Col>
                <Col span={12}></Col>
              </Row>
            </Card>
          </Col>

          <Col xs={24} md={12}>
            <Card
              style={{
                borderRadius: "16px",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.15)",
                background: "linear-gradient(135deg, #f0f6ff, #f8fbff)",
              }}
            >
              <Title level={4}>
                <b>Target Search Feature</b>
              </Title>
              <Paragraph>
                The Target Search feature allows users to explore biological
                molecule data by selecting from three powerful and widely used
                databases:{" "}
                <b>UniProt, AlphaFold, and the Protein Data Bank (PDB).</b>{" "}
                Users can choose one of these databases and then enter the name
                of a molecule or protein to retrieve detailed and reliable
                information. Depending on the selected database, the system
                fetches data such as protein sequences, biological functions,
                annotations, and structural insights. One of the key highlights
                of this feature is the 3D structure visualization of the
                selected molecule, providing an interactive and informative
                model for users to examine. Whether you are a researcher,
                biologist, or student, this intuitive and efficient tool offers
                quick access to bioinformatics resources, enabling a deeper
                understanding of molecular targets in a visually engaging
                format.
              </Paragraph>
              <Row gutter={16}>
                <Col span={12}></Col>
                <Col span={12}></Col>
              </Row>
            </Card>
          </Col>
        </Row>
      </div>
    </>
  );
};

export default Main;
