import { Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import { useAuth } from "./AuthContext";

import Login from "./Components/Auth/Login";
import Register from "./Components/Auth/Register";
import CompoundSearch from "./Components/CompoundSearch/CompoundSearch";
import MarvinWrapper from "./Components/CompoundSearch/MarvinWrapper";
import ExactSearch from "./Components/pages/ExactSearch";
import LandingPage from "./Components/pages/LandingPage";
import Main from "./Components/pages/Main";
import SimilarSearch from "./Components/pages/SimilarSearch";
import { Target } from "./Components/TargetSearch";

function App() {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;

  return (
    <Routes>
      {!user ? (
        <>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </>
      ) : (
        <Route path="/" element={<LandingPage />}>
          <Route index element={<Main />} />

          <Route path="compound" element={<CompoundSearch />}>
            <Route index element={<MarvinWrapper />} />
            <Route path="exact/:smiles" element={<ExactSearch />} />
            <Route path="similar/:smiles" element={<SimilarSearch />} />
          </Route>

          <Route path="target-search" element={<Target />} />

          <Route path="marvin" element={<MarvinWrapper />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Route>
      )}
    </Routes>
  );
}

export default App;
