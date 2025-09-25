import * as $3Dmol from "3dmol";
import { Collapse, Flex, Input, Select, Spin, Typography } from "antd";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { CButton } from "../common";
import "./Target.css";

const { Title } = Typography;

const placeholderData = {
  alpha: "Search by AlphaFold2 ID",
  pdb: "Search by PDB ID",
  uniprot: "Search by UniProt ID",
};

const Target = () => {
  const [isLoading, setLoading] = useState(false);
  const [selectedDatabase, setSelectedDatabase] = useState(null);
  const [search, setSearch] = useState("");
  const [data, setData] = useState(null);
  const [pdbId, setPdbId] = useState(null);
  const [activeKeys, setActiveKeys] = useState([]);
  const viewerRef = useRef(null);

  const handleDatabaseChange = (value) => {
    setSelectedDatabase(value);
  };

  const handleSearch = async () => {
    if (!search.trim()) {
      alert("Please enter a valid search term!");
      return;
    }

    setLoading(true);
    setData(null);
    setPdbId(null);

    try {
      if (selectedDatabase === "pdb") {
        const response = await axios.get(
          `https://data.rcsb.org/rest/v1/core/entry/${search}`
        );

        const {
          struct_keywords,
          rcsb_entry_info,
          rcsb_primary_citation,
          audit_author,
          exptl,
          rcsb_entity_source_organism,
        } = response.data;

        setData({
          Title: response.data?.struct.title || "Not available",
          ExperimentalMethod: exptl?.[0]?.method || "Not available",
          Resolution:
            rcsb_entry_info?.resolution_combined?.[0] || "Not available",
          Classification: struct_keywords?.pdbx_keywords || "Not available",
          MacroMoleculeName: struct_keywords?.pdbx_keywords || "Not available",
          NumberOfChains:
            rcsb_entry_info?.polymer_entity_count || "Not available",
          SourceOrganism:
            rcsb_entity_source_organism?.[0]?.ncbi_scientific_name ||
            "Not available",
          Authors:
            audit_author?.map((author) => author.name).join(", ") || "N/A",
          DOI: rcsb_primary_citation?.pdbx_database_id_doi || "Not available",
        });

        setPdbId(search);
      } else if (selectedDatabase === "uniprot") {
        const response = await axios.get(
          `https://rest.uniprot.org/uniprotkb/${search}.json`
        );

        const { accession, proteinDescription, organism, genes, sequence } =
          response.data;

        setData({
          AccessionID: accession || "Not available",
          EntityName:
            proteinDescription?.recommendedName?.fullName?.value ||
            "Not available",
          ProteinName:
            proteinDescription?.recommendedName?.fullName?.value ||
            "Not available",
          GeneName: genes?.[0]?.geneName?.value || "Not available",
          Organism: organism?.scientificName || "Not available",
          Length: sequence?.length || "Not available",
        });

        const pdbEntry = response.data.uniProtKBCrossReferences?.find(
          (ref) => ref.database === "PDB"
        );
        setPdbId(pdbEntry?.id || null);
      } else if (selectedDatabase === "alpha") {
        const response = await axios.get(
          `https://alphafold.ebi.ac.uk/api/prediction/${search}`
        );

        if (response.data.length > 0) {
          const result = response.data[0];

          setData({
            UniProtID: result?.uniprotAccession || "Not available",
            ProteinName: result?.uniprotDescription || "Not available",
            GeneName: result?.gene || "Not available",
            SourceOrganism: result?.organism || "Not available",
          });

          setPdbId(result?.uniprotAccession || null);
        } else {
          alert("No results found for the given AlphaFold2 ID.");
          setData(null);
        }
      } else {
        alert("Invalid selection. Please select a valid database.");
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      setData(null);
      setPdbId(null);
    }

    setLoading(false);
  };

  useEffect(() => {
    if (activeKeys.includes("3D") && pdbId) {
      setTimeout(() => {
        if (viewerRef.current) {
          const viewerElement = viewerRef.current;
          viewerElement.innerHTML = ""; 

          const viewer = new $3Dmol.GLViewer(viewerElement, {
            backgroundColor: "white",
          });

          let modelUrl = "";

          if (selectedDatabase === "pdb" || selectedDatabase === "uniprot") {
            modelUrl = `https://files.rcsb.org/download/${pdbId}.pdb`;
          } else if (selectedDatabase === "alpha") {
            modelUrl = `https://alphafold.ebi.ac.uk/files/AF-${pdbId}-F1-model_v3.pdb`;
          }

          axios
            .get(modelUrl)
            .then((res) => {
              viewer.addModel(res.data, "pdb");
              viewer.setStyle({}, { cartoon: { color: "spectrum" } });
              viewer.zoomTo();
              viewer.render();
            })
            .catch((error) => {
              console.error("Error fetching 3D structure:", error);
              alert("Error fetching 3D structure. Please check the PDB ID.");
            });
        }
      }, 300); 
    }
  }, [activeKeys, pdbId, selectedDatabase]);

  const collapseItems = data
    ? [
        ...Object.entries(data).map(([key, value], index) => ({
          key: String(index + 1),
          label: key.replace(/([A-Z])/g, " $1").trim(),
          children: <p>{value}</p>,
        })),
        pdbId && {
          key: "3D",
          label: "3D Structure",
          children: (
            <div
              ref={viewerRef}
              id="viewer3Dmol"
              style={{
                width: "100%",
                height: "500px",
                marginTop: "10px",
                position: "relative",
                zIndex: 1,
              }}
            />
          ),
        },
      ].filter(Boolean)
    : [];

  return (
    <div>
      <div style={{ padding: "20px" }}>
        <Flex gap={10} align="center">
          <Select
            showSearch
            placeholder="Select a database for target search"
            optionFilterProp="label"
            value={selectedDatabase}
            onChange={handleDatabaseChange}
            style={{ minWidth: "200px" }}
            options={[
              { value: "alpha", label: "AlphaFold2" },
              { value: "pdb", label: "PDB" },
              { value: "uniprot", label: "UniProt" },
            ]}
          />

          <Input
            placeholder={
              selectedDatabase
                ? placeholderData[selectedDatabase]
                : "Select a database first"
            }
            value={search}
            onPressEnter={handleSearch}
            style={{ minWidth: "300px" }}
            onChange={(e) => setSearch(e.target.value)}
          />

          <CButton title="Search" type="primary" onClick={handleSearch} />
        </Flex>

        <Spin spinning={isLoading}>
          {data && (
            <div style={{ marginTop: "20px" }}>
              <Title level={3}>
                {selectedDatabase === "pdb"
                  ? "PDB Entry Details"
                  : selectedDatabase === "uniprot"
                  ? "UniProt Entry Details"
                  : "AlphaFold2 Entry Details"}
              </Title>

              <Collapse
                items={collapseItems}
                activeKey={activeKeys}
                onChange={(keys) =>
                  setActiveKeys(Array.isArray(keys) ? keys : [keys])
                }
              />
            </div>
          )}
        </Spin>
      </div>
    </div>
  );
};

export default Target;
