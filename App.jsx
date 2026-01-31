import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import { useAuth } from "./context/AuthContext";

import Home from "./pages/Home";
import Skills from "./pages/Skills";
import Events from "./pages/Events";
import Mentors from "./pages/Mentors";
import TeamFinder from "./pages/TeamFinder";
import Login from "./pages/Login";

export default function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div style={{ height: "100vh", display: "flex", justifyContent: "center", alignItems: "center", color: "white" }}>Loading...</div>;
  }

  return (
    <BrowserRouter>
      {user && <Navbar />}

      <Routes>
        <Route
          path="/login"
          element={user ? <Navigate to="/" /> : <Login />}
        />

        <Route
          path="/"
          element={user ? <Home /> : <Navigate to="/login" />}
        />
        <Route
          path="/skills"
          element={user ? <Skills /> : <Navigate to="/login" />}
        />
        <Route
          path="/events"
          element={user ? <Events /> : <Navigate to="/login" />}
        />
        <Route
          path="/mentors"
          element={user ? <Mentors /> : <Navigate to="/login" />}
        />
        <Route
          path="/teams"
          element={user ? <TeamFinder /> : <Navigate to="/login" />}
        />
      </Routes>
    </BrowserRouter>
  );
}
