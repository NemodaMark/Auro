import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/MovieProfile.css";

// Ikonok importálása
import likeIcon from "../assets/LikeDislike/like.png";
import dislikeIcon from "../assets/LikeDislike/dislike.png";
import favIcon from "../assets/LikeDislike/fav.png";
import starIcon from "../assets/Rating/star.png";

function MovieProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [userReaction, setUserReaction] = useState(null);
  const [ratingPercent, setRatingPercent] = useState(null); // null = nincs reakció
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [replyOpenId, setReplyOpenId] = useState(null); // megnyitott reply form comment id-ja
  const [replyText, setReplyText] = useState("");
  const [, setTick] = useState(0); // percenként frissítéshez

  // Demo filmek (később backend API-ból)
  const allMovies = [
    {
      id: 1,
      title: "Inception",
      year: "2010",
      director: "Christopher Nolan",
      description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
      poster: "https://i.ebayimg.com/images/g/rJUAAOSw~e5ZW6ol/s-l1600.webp",
      genres: ["Sci-Fi", "Action", "Thriller"]
    },
    {
      id: 2,
      title: "The Matrix",
      year: "1999",
      director: "The Wachowskis",
      description: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
      poster: "https://m.media-amazon.com/images/I/51EG732BV3L._AC_.jpg",
      genres: ["Sci-Fi", "Action"]
    },
    {
      id: 3,
      title: "Interstellar",
      year: "2014",
      director: "Christopher Nolan",
      description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
      poster: "https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      genres: ["Sci-Fi", "Adventure", "Drama"]
    }
  ];

  useEffect(() => {
    const foundMovie = allMovies.find((m) => m.id === parseInt(id));
    setMovie(foundMovie);
  }, [id]);

  // percenként frissítjük az időszöveget (time-ago)
  useEffect(() => {
    const idt = setInterval(() => setTick((t) => t + 1), 60_000);
    return () => clearInterval(idt);
  }, []);

  const handleReaction = (reaction) => {
    // toggle logic
    const next = userReaction === reaction ? null : reaction;
    setUserReaction(next);

    // percent logic: like/favorite => 100, dislike => 0, none => null
    if (next === "dislike") setRatingPercent(0);
    else if (next === "like" || next === "favorite") setRatingPercent(100);
    else setRatingPercent(null);

    // TODO: API hívás ide: POST /api/movies/:id/reactions
    console.log("Film értékelése:", next);
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (newComment.trim()) {
      const comment = {
        id: Date.now(),
        text: newComment,
        author: "Felhasználó", // később a bejelentkezett user neve
        createdAt: Date.now(),
        replies: []
      };
      setComments([comment, ...comments]);
      setNewComment("");

      // TODO: POST /api/movies/:id/comments
    }
  };

  // reply form megnyitása / bezárása
  const toggleReplyForm = (commentId) => {
    if (replyOpenId === commentId) {
      setReplyOpenId(null);
      setReplyText("");
    } else {
      setReplyOpenId(commentId);
      setReplyText("");
    }
  };

  const handleReplySubmit = (e, commentId) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    const reply = {
      id: Date.now(),
      text: replyText,
      author: "Felhasználó",
      createdAt: Date.now()
    };
    setComments((prev) =>
      prev.map((c) =>
        c.id === commentId ? { ...c, replies: [reply, ...(c.replies || [])] } : c
      )
    );
    setReplyOpenId(null);
    setReplyText("");
  };

  const timeAgo = (timestamp) => {
    if (!timestamp) return "";
    const diff = Math.floor((Date.now() - timestamp) / 1000); // másodperc
    if (diff < 5) return "most";
    if (diff < 60) return `${diff} másodperce`;
    const minutes = Math.floor(diff / 60);
    if (minutes < 60) return minutes === 1 ? "1 perce" : `${minutes} perce`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return hours === 1 ? "1 órája" : `${hours} órája`;
    const days = Math.floor(hours / 24);
    if (days < 7) return days === 1 ? "1 napja" : `${days} napja`;
    const weeks = Math.floor(days / 7);
    if (weeks < 5) return weeks === 1 ? "1 hete" : `${weeks} hete`;
    const months = Math.floor(days / 30);
    if (months < 12) return months === 1 ? "1 hónapja" : `${months} hónapja`;
    const years = Math.floor(days / 365);
    return years === 1 ? "1 éve" : `${years} éve`;
  };

  if (!movie) {
    return (
      <div className="movie-profile-container">
        <p className="error-message">Film nem található</p>
        <button onClick={() => navigate("/movies")} className="back-btn">
          Vissza a filmekhez
        </button>
      </div>
    );
  }

  return (
    <div className="movie-profile-container">
      <button onClick={() => navigate("/movies")} className="back-btn">
        ← Vissza
      </button>

      <div className="movie-profile-content">
        <div className="movie-poster-large">
          {movie.poster ? (
            <img src={movie.poster} alt={movie.title} />
          ) : (
            <div className="placeholder">Nincs kép</div>
          )}
        </div>

        <div className="movie-details">
          <h1 className="movie-title">{movie.title}</h1>

          {/* Rating stars + percent */}
          <div
            className={
              "rating-row " +
              (ratingPercent === 100 ? "rating-full" : ratingPercent === 0 ? "rating-zero" : "")
            }
            aria-hidden="true"
          >
            <div className="stars" role="img" aria-label="5 csillag">
              {[0, 1, 2, 3, 4].map((i) => (
                <img key={i} src={starIcon} alt="star" className="star-icon" />
              ))}
            </div>
            <div className="rating-percent">{ratingPercent !== null ? `${ratingPercent}%` : "—"}</div>
          </div>

          <div className="movie-meta">
            <p>
              <strong>Kiadás éve:</strong> {movie.year}
            </p>
            <p>
              <strong>Műfajok:</strong> {movie.genres.join(", ")}
            </p>
            <p>
              <strong>Rendező:</strong> {movie.director}
            </p>
          </div>

          <div className="movie-description">
            <h2>Leírás</h2>
            <p>{movie.description}</p>
          </div>

          {/* Értékelő gombok */}
          <div className="reaction-buttons">
            <button
              className={`reaction-btn like-btn ${userReaction === "like" ? "active" : ""}`}
              onClick={() => handleReaction("like")}
              aria-label="Tetszik"
            >
              <img src={likeIcon} alt="Tetszik" />
            </button>

            <button
              className={`reaction-btn dislike-btn ${userReaction === "dislike" ? "active" : ""}`}
              onClick={() => handleReaction("dislike")}
              aria-label="Nem tetszik"
            >
              <img src={dislikeIcon} alt="Nem tetszik" />
            </button>

            <button
              className={`reaction-btn favorite-btn ${userReaction === "favorite" ? "active" : ""}`}
              onClick={() => handleReaction("favorite")}
              aria-label="Kedvenc"
            >
              <img src={favIcon} alt="Kedvencekhez adás" />
            </button>
          </div>

          {/* Komment szekció */}
          <div className="comments-section">
            <h2 className="comments-title">Hozzászólások ({comments.length})</h2>

            {/* Új komment input */}
            <form onSubmit={handleCommentSubmit} className="comment-form">
              <input
                type="text"
                className="comment-input"
                placeholder="Írj hozzászólást..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
              />
              <button type="submit" className="comment-submit-btn">
                Küldés
              </button>
            </form>

            {/* Kommentek listája */}
            <div className="comments-list">
              {comments.length > 0 ? (
                comments.map((comment) => (
                  <div key={comment.id} className="comment-item">
                    <div className="comment-header">
                      <span className="comment-author">{comment.author}</span>
                      <span className="comment-date">{timeAgo(comment.createdAt)}</span>
                    </div>
                    <p className="comment-text">{comment.text}</p>

                    <div className="comment-actions">
                      <button
                        className="reply-button"
                        onClick={() => toggleReplyForm(comment.id)}
                        aria-expanded={replyOpenId === comment.id}
                      >
                        Reply ({(comment.replies || []).length})
                      </button>
                    </div>

                    {/* Reply form (ha megnyitva) */}
                    {replyOpenId === comment.id && (
                      <form
                        className="reply-form"
                        onSubmit={(e) => handleReplySubmit(e, comment.id)}
                      >
                        <input
                          type="text"
                          className="reply-input"
                          placeholder="Írj választ..."
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                        />
                        <button type="submit" className="reply-submit-btn">
                          Válasz
                        </button>
                      </form>
                    )}

                    {/* Replies list */}
                    {(comment.replies || []).length > 0 && (
                      <div className="replies-list">
                        {(comment.replies || []).map((r) => (
                          <div key={r.id} className="reply-item">
                            <div className="reply-header">
                              <span className="reply-author">{r.author}</span>
                              <span className="reply-date">{timeAgo(r.createdAt)}</span>
                            </div>
                            <p className="reply-text">{r.text}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <p className="no-comments">Még nincs hozzászólás. Légy te az első!</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieProfile;