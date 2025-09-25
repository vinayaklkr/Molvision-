import React, { useEffect, useState } from "react";
import { getExactSearch, getPubChemDataFromSMILES } from "../../api/CompoundApi";
import { Spin, Table } from "antd";
import { useNavigate } from "react-router-dom";

const ExactSearch = ({ smiles }) => {
  const [result, setResult] = useState(null);
  const [pubchemData, setPubchemData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (smiles) {
      setLoading(true);
      setError(null);
      setResult(null);
      setPubchemData(null);

      getExactSearch(smiles)
        .then((res) => {
          if (res?.Data?.Molecules?.length > 0) {
            setResult(res.Data.Molecules[0]);
          } else {
            setResult(null);
          }
        })
        .catch(setError)
        .finally(() => setLoading(false));

      getPubChemDataFromSMILES(smiles)
        .then(setPubchemData)
        .catch((err) => {
          console.error("Failed to fetch PubChem data:", err);
        });
    }
  }, [smiles]);

  const dataSource = [
    { key: "1", property: "Name", value: pubchemData?.IUPACName || "N/A" },
    { key: "2", property: "Molecular Formula", value: pubchemData?.MolecularFormula || "N/A" },
    { key: "3", property: "Molecular Weight", value: pubchemData?.MolecularWeight || "N/A" },
    { key: "4", property: "SMILES", value: result?.smiles || smiles || "N/A" },
    { key: "5", property: "Canonical SMILES", value: pubchemData?.CanonicalSMILES || "N/A" },
    { key: "6", property: "Isomeric SMILES", value: pubchemData?.IsomericSMILES || "N/A" },
    { key: "7", property: "Complexity", value: pubchemData?.Complexity ?? "N/A" },
    { key: "8", property: "Charge", value: pubchemData?.Charge ?? "N/A" },
    { key: "9", property: "Hydrogen Bond Donor Count", value: pubchemData?.HBondDonorCount ?? "N/A" },
    { key: "10", property: "Hydrogen Bond Acceptor Count", value: pubchemData?.HBondAcceptorCount ?? "N/A" },
  ];

  const columns = [
    { title: "Property", dataIndex: "property", key: "property" },
    { title: "Value", dataIndex: "value", key: "value" },
  ];

  return (
    <Spin spinning={loading}>
      <div style={{ padding: "1rem" }}>
        <button
          onClick={() => navigate("/compound")}
          style={{
            marginBottom: "1rem",
            padding: "6px 12px",
            borderRadius: "4px",
            backgroundColor: "#1890ff",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          ⬅️ Back to Drawing
        </button>

        <h2>Exact Search Result</h2>
        {error && <p style={{ color: "red" }}>Error: {error.message}</p>}

        {!loading && result ? (
          <Table
            dataSource={dataSource}
            columns={columns}
            pagination={false}
            bordered
            style={{ maxWidth: 800 }}
          />
        ) : (
          !loading && !error && <p>No result found.</p>
        )}
      </div>
    </Spin>
  );
};

export default ExactSearch;
