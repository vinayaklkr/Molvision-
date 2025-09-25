
import { useParams, useLocation } from "react-router-dom";
import MarvinWrapper from "./MarvinWrapper";
import ExactSearch from "../pages/ExactSearch";
import SimilarSearch from "../pages/SimilarSearch";

const CompoundSearch = () => {
  const { smiles } = useParams();
  const location = useLocation();
  console.log("object", location);

  const defaultLocation = location.pathname === "/compound";
  const isExactSearch = location.pathname.includes("exact");
  const isSimilarSearch = location.pathname.includes("similar");

  return (
    <div style={{ backgroundColor: "" }}>
      {defaultLocation && <MarvinWrapper />}
      {isExactSearch && <ExactSearch smiles={smiles} />}
      {isSimilarSearch && <SimilarSearch smiles={smiles} />}
    </div>
  );
};

export default CompoundSearch;