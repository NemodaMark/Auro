import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import NavBar from "./components/NavBar";
import MovieList from "./pages/MovieList";
import MovieProfile from "./pages/MovieProfile";
import LoginSignUp from "./pages/LoginSignUp";
import Profile from "./pages/Profile";
import Upload from "./pages/Upload";
import Settings from "./pages/Settings";
import "./index.css";

function App() {
  const [theme, setTheme] = useState("light");

  return (
    <div className={`app-container ${theme}`}>
      <NavBar theme={theme} setTheme={setTheme} />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<MovieList />} />
          <Route path="/movies/:id" element={<MovieProfile />} />
          <Route path="/login" element={<LoginSignUp />} />
          <Route path="/upload" element={<Upload />} /> {/* Filmfeltöltés oldal */}
          <Route path="/settings" element={<Settings theme={theme} setTheme={setTheme} />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;