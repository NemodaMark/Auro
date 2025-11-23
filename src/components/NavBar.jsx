import React, { useState, useRef } from "react";
import "../styles/Navbar.css";
import { useNavigate } from "react-router-dom";
import Settings from "../pages/Settings";

import searchBlackIcon from "../assets/SearchButton/search-b.png";
import darkModeIcon from "../assets/ToggleTheme/dark-toggle.png";
import lightModeIcon from "../assets/ToggleTheme/light-toggle.png";
import blankProfilePic from "../assets/blankpfp.jpg";
import profileIcon from "../assets/Profile/sample_user.png";
import uploadIcon from "../assets/upload.png";
import logoutIcon from "../assets/Profile/logout.png";
import hamburgerIcon from "../assets/responsive_hamburger.png";
import closeIcon from "../assets/responsive_hamburger.png";

function NavBar({ theme, setTheme, allMovies }) {
  const navigate = useNavigate();
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchInputRef = useRef(null);

  const toggle_mode = () => {
    // kept for compatibility if needed elsewhere
    theme === "light" ? setTheme("dark") : setTheme("light");
  };

  const handleLogout = () => {
    console.log("Kijelentkezés...");
    setIsProfileMenuOpen(false);
    setIsMobileMenuOpen(false);
    navigate("/");
  };

  const handleSearch = (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    // Keresési logika (itt a filmek listáját kellene használni)
    const results = allMovies.filter(movie =>
      movie.title.toLowerCase().includes(query.toLowerCase())
    );
    setSearchResults(results);
  };

  const toggleSearch = () => {
    setIsSearchOpen((v) => {
      const next = !v;
      // fókusz az inputra amikor megnyílik
      if (next) {
        setTimeout(() => searchInputRef.current?.focus(), 0);
      }
      return next;
    });
  };
  
  return (
    <div className={`navbar ${theme}`}>
      <ul>
        <div className={`left-items ${theme}`}>
          {/* HAMBURGER BAL OLDALT */}
          <li className="hamburger">
            <button
              className="hamburger-btn"
              aria-label="Menü"
              onClick={() => setIsMobileMenuOpen((v) => !v)}
            >
              <img src={isMobileMenuOpen ? closeIcon : hamburgerIcon} alt="Menü" />
            </button>
          </li>

          {/* Asztali: Filmlista + kereső (tablet alatt elrejtjük) */}
          <li>
            <div className="film-list" onClick={() => navigate("/movies")}>
              Filmlista
            </div>
          </li>

          <li>
            <div className={`search-box ${isSearchOpen ? "open" : "closed"}`}>
              <img
                src={searchBlackIcon}
                alt="Search"
                className="search-icon-black"
                onClick={toggleSearch}
                role="button"
              />

              {isSearchOpen && (
                <>
                  <input
                    ref={searchInputRef}
                    type="text"
                    placeholder="Felhasználó keresése..."
                    value={searchQuery}
                    onChange={handleSearch}
                    className="navbar-search-input"
                    aria-label="Felhasználó keresése"
                  />

                  {searchQuery && searchResults.length > 0 && (
                    <div className="search-results">
                      {searchResults.map((movie) => (
                        <div
                          key={movie.id}
                          className="search-result-item"
                          onClick={() => {
                            navigate(`/movies/${movie.id}`);
                            setSearchQuery("");
                            setSearchResults([]);
                            setIsSearchOpen(false);
                          }}
                        >
                          {movie.title}
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          </li>
        </div>

        {/* Középen a cím */}
        <div className="center-items">
          <li>
            <div className={`app-title ${theme}`} onClick={() => navigate("/")}>
              Auro
            </div>
          </li>
        </div>

        {/* Jobb oldalon: login/profil asztalin, toggle mindig (tablet alatt csak toggle) */}
        <div className={`right-items ${theme}`}>
          <li>
            <div className="login-signup" onClick={() => navigate("/login")}>
              Bejelentkezés / Regisztráció
            </div>
          </li>

          <li className="profile-container">
            <div className="profile" onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}>
              <img src={blankProfilePic} alt="Profilkép" />
            </div>
            {isProfileMenuOpen && (
              <div className="profile-dropdown">
                <div
                  className="dropdown-item"
                  onClick={() => {
                    navigate("/profile");
                    setIsProfileMenuOpen(false);
                  }}
                >
                  <img src={profileIcon} alt="Profil" className="dropdown-icon" />
                  <span>Profil szerkesztése</span>
                </div>

                <div
                  className="dropdown-item"
                  onClick={() => {
                    navigate("/upload");
                    setIsProfileMenuOpen(false);
                  }}
                >
                  <img src={uploadIcon} alt="Filmfeltöltés" className="dropdown-icon" />
                  <span>Filmfeltöltés</span>
                </div>

                {/* INLINE SETTINGS SLIDER (kis lenyíló csúszka) */}
                <div className="dropdown-item settings-inline">
                  <Settings theme={theme} setTheme={setTheme} inline />
                </div>

                <div className="dropdown-item" onClick={handleLogout}>
                  <img src={logoutIcon} alt="Kijelentkezés" className="dropdown-icon" />
                  <span>Kijelentkezés</span>
                </div>
              </div>
            )}
          </li>
        </div>
      </ul>

      {/* Mobil/Tablet lenyíló menü – BAL OLDALON */}
      {isMobileMenuOpen && (
        <div className={`mobile-menu ${theme}`}>
          <button
            className="mobile-item"
            onClick={() => {
              navigate("/movies");
              setIsMobileMenuOpen(false);
            }}
          >
            Filmlista
          </button>

          <div className="mobile-item">
            <div className="search-box">
              <img src={searchBlackIcon} alt="Search" className="search-icon-black" />
              <input type="text" placeholder="Felhasználók keresése..." />
            </div>
          </div>

          <div className="mobile-item profile-row">
            <img src={blankProfilePic} alt="Profilkép" className="menu-profile-img" />
            <div className="profile-actions">
              <div
                className="dropdown-item"
                onClick={() => {
                  navigate("/profile");
                  setIsMobileMenuOpen(false);
                }}
              >
                <span>Profil szerkesztése</span>
              </div>
              <div className="dropdown-item" onClick={handleLogout}>
                <span>Kijelentkezés</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default NavBar;