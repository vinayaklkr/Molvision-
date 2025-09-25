import React, { useRef } from "react";
import { CButton } from "../common";
import { Flex, message } from "antd";
import { useNavigate } from "react-router-dom";

const MarvinWrapper = () => {
  const iframeRef = useRef(null);
  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();

  const onClick = async (searchType) => {
    try {
      const smiles = await handleSmiles();
      if (!smiles) {
        messageApi.open({
          type: "error",
          content: "Please draw the structure to search.",
          className: "custom-class",
          style: { marginTop: "30vh" },
        });
        return;
      }
      console.log("SMILES Output:", smiles);
      navigate(`${searchType}/${encodeURIComponent(smiles)}`);
    } catch (err) {
      console.error("Error during search:", err);
    }
  };

  const getMolFromEditor = () => {
    if (!iframeRef.current || !iframeRef.current.contentWindow) {
      console.error("Editor is not loaded.");
      return null;
    }
    return iframeRef.current.contentWindow.exportMol();
  };

  const handleSmiles = async () => {
    try {
      const mol = await getMolFromEditor();
      if (!mol) {
        throw new Error("Failed to get molecular data.");
      }
      const molecule = Kekule.IO.loadFormatData(mol, "mol");
      return Kekule.IO.saveFormatData(molecule, "smi");
    } catch (err) {
      console.error("SMILES Conversion Error:", err);
      return null;
    }
  };

  return (
    <div>
      {contextHolder}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <iframe
          ref={iframeRef}
          id="sketch"
          src="editor.html"
          style={{
            width: "100vw",
            height: "500px",
            border: "1px solid darkgray",
          }}
        />
      </div>
      <Flex gap={10} style={{ marginTop: "10px" }}>
        <CButton title="Exact Search" onClick={() => onClick("exact")} />
        <CButton title="Similar Search" onClick={() => onClick("similar")} />
      </Flex>
    </div>
  );
};

export default MarvinWrapper;
