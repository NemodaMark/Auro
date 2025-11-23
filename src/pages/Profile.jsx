import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Profile.css";
import blankProfilePic from "../assets/blankpfp.jpg";

export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [freshUploads, setFreshUploads] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);

  useEffect(() => {
    // TODO: replace demo data with API calls (GET /api/user, /api/movies?sort=fresh, /api/movies?sort=popular)
    setUser({
      id: 1,
      username: "filmlover92",
      bio: "Kedvenc műfaj: sci-fi és pszichothriller. Szeretek ritka gyöngyszemeket felfedezni.",
      avatar: blankProfilePic,
    });

    setFreshUploads([
      { id: 11, title: "New Dawn", year: 2024, poster: "https://picsum.photos/seed/newdawn/300/450" },
      { id: 12, title: "Silent Tide", year: 2025, poster: "https://picsum.photos/seed/silent/300/450" },
      { id: 13, title: "Neon Skies", year: 2025, poster: "https://picsum.photos/seed/neon/300/450" },
      { id: 14, title: "Glass Heart", year: 2024, poster: "https://picsum.photos/seed/glass/300/450" },
    ]);

    setPopularMovies([
      { id: 2, title: "Inception", year: 2010, poster: "https://i.ebayimg.com/images/g/rJUAAOSw~e5ZW6ol/s-l1600.webp" },
      { id: 3, title: "Interstellar", year: 2014, poster: "https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
      { id: 4, title: "The Matrix", year: 1999, poster: "https://m.media-amazon.com/images/I/51EG732BV3L._AC_.jpg" },
      { id: 5, title: "Arrival", year: 2016, poster: "https://picsum.photos/seed/arrival/300/450" },
    ]);
  }, []);

  const openMovie = (id) => navigate(`/movies/${id}`);

  if (!user) return null;

  return (
    <div className="profile-page">
      <div className="profile-header">
        <img className="profile-avatar" src={user.avatar} alt={`${user.username} avatar`} />
        <div className="profile-meta">
          <h2 className="profile-username">{user.username}</h2>
          <p className="profile-bio">{user.bio}</p>
        </div>
      </div>

      <div className="profile-sections">
        <section className="movies-section">
          <div className="section-header">
            <h3>Kedvenc filmek</h3>
            <span className="section-count">{freshUploads.length}</span>
          </div>
          <div className="movies-grid">
            {freshUploads.map((m) => (
              <article key={m.id} className="movie-card" onClick={() => openMovie(m.id)}>
                <div className="poster-wrap">
                  <img src={m.poster} alt={m.title} />
                </div>
                <div className="movie-card-meta">
                  <div className="movie-card-title">{m.title}</div>
                  <div className="movie-card-year">{m.year}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="movies-section">
          <div className="section-header">
            <h3>Nemrég szerkesztett</h3>
            <span className="section-count">{popularMovies.length}</span>
          </div>
          <div className="movies-grid">
            {popularMovies.map((m) => (
              <article key={m.id} className="movie-card" onClick={() => openMovie(m.id)}>
                <div className="poster-wrap">
                  <img src={m.poster} alt={m.title} />
                </div>
                <div className="movie-card-meta">
                  <div className="movie-card-title">{m.title}</div>
                  <div className="movie-card-year">{m.year}</div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}