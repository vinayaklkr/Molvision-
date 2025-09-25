import React, { useEffect, useState } from "react";
import {
  getSimilarSearch,
  getPubChemDataFromSMILES,
} from "../../api/CompoundApi";
import { Spin, Table } from "antd";
import { useNavigate } from "react-router-dom";

const SimilarSearch = ({ smiles }) => {
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [pubchemDataMap, setPubchemDataMap] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (smiles) {
      setLoading(true);
      setError(null);
      setResult(null);
      setPubchemDataMap({});

      getSimilarSearch(smiles)
        .then((res) => {
          setResult(res);
          const molecules = res?.Data?.Molecules || [];

          Promise.all(
            molecules.slice(0, 10).map((mol) =>
              getPubChemDataFromSMILES(mol.SMILES).then((data) => ({
                smiles: mol.SMILES,
                data,
              }))
            )
          ).then((allData) => {
            const map = {};
            allData.forEach(({ smiles, data }) => {
              map[smiles] = data;
            });
            setPubchemDataMap(map);
          });
        })
        .catch(setError)
        .finally(() => setLoading(false));
    }
  }, [smiles]);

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

        <h2>Similar Search Results</h2>
        {error && <p style={{ color: "red" }}>Error: {error.message}</p>}

        {!result ? (
          <p>Loading or no result found...</p>
        ) : result.Data?.Molecules?.length === 0 ? (
          <p>No similar molecules found.</p>
        ) : (
          result.Data.Molecules.slice(0, 10).map((mol) => {
            const pubchem = pubchemDataMap[mol.SMILES] || {};
            const dataSource = [
              {
                key: "1",
                property: "Molport ID",
                value: mol["Molport Id"] || "N/A",
              },
              { key: "2", property: "SMILES", value: mol.SMILES || "N/A" },
              {
                key: "3",
                property: "Canonical SMILES",
                value: mol["Canonical SMILES"] || "N/A",
              },
              {
                key: "4",
                property: "Verified Amount (mg)",
                value: mol["Verified Amount"] ?? "N/A",
              },
              {
                key: "5",
                property: "Unverified Amount (mg)",
                value: mol["Unverified Amount"] ?? "N/A",
              },
              {
                key: "6",
                property: "Similarity Index",
                value:
                  mol["Similarity Index"] !== undefined
                    ? `${(mol["Similarity Index"] * 100).toFixed(2)}%`
                    : "N/A",
              },
              {
                key: "7",
                property: "Name (IUPAC)",
                value: pubchem.IUPACName || "N/A",
              },
              {
                key: "8",
                property: "Molecular Formula",
                value: pubchem.MolecularFormula || "N/A",
              },
              {
                key: "9",
                property: "Molecular Weight",
                value: pubchem.MolecularWeight || "N/A",
              },
              {
                key: "10",
                property: "Canonical SMILES",
                value: pubchem.CanonicalSMILES || "N/A",
              },
              {
                key: "11",
                property: "Isomeric SMILES",
                value: pubchem.IsomericSMILES || "N/A",
              },
              {
                key: "12",
                property: "Complexity",
                value: pubchem.Complexity ?? "N/A",
              },
              { key: "13", property: "Charge", value: pubchem.Charge ?? "N/A" },
              {
                key: "14",
                property: "H-Bond Donor Count",
                value: pubchem.HBondDonorCount ?? "N/A",
              },
              {
                key: "15",
                property: "H-Bond Acceptor Count",
                value: pubchem.HBondAcceptorCount ?? "N/A",
              },
            ];

            return (
              <div
                key={mol.Id}
                style={{
                  border: "1px solid #ccc",
                  borderRadius: "6px",
                  padding: "1rem",
                  marginBottom: "1.5rem",
                  background: "#f9f9f9",
                  maxWidth: "800px",
                }}
              >
                <h3 style={{ marginBottom: "1rem" }}>
                  {mol["Molport Id"] || "Molecule"}
                </h3>
                <Table
                  dataSource={dataSource}
                  columns={columns}
                  pagination={false}
                  bordered
                  size="small"
                />
              </div>
            );
          })
        )}
      </div>
    </Spin>
  );
};

export default SimilarSearch;
