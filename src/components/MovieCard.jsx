import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/MovieCard.css";

export default function MovieCard({
  id,
  title = "Film címe",
  year = "2025",
  director = "Rendező",
  poster,
}) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/movies/${id}`);
  };

  const onKey = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <article
      className="movie-card"
      onClick={handleClick}
      onKeyDown={onKey}
      role="button"
      tabIndex={0}
      aria-label={`${title} részletek megjelenítése`}
    >
      <div className="poster-wrap">
        {poster ? (
          <img src={poster} alt={`${title} plakát`} className="poster" />
        ) : (
          <div className="poster placeholder">No Image</div>
        )}
      </div>

      <div className="card-content">
        <h3 className="title">{title}</h3>
      </div>

      <div className="details">
        <div className="meta">
          <span className="meta-item"><strong>Kiadás:</strong> {year}</span>
          <span className="meta-item"><strong>Rendező:</strong> {director}</span>
        </div>
      </div>
    </article>
  );
}