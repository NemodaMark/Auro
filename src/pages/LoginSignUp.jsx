import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login, register } from "../hooks/authService";
import "../styles/LoginSignUp.css";

function LoginSignUp() {
  const [action, setAction] = useState("Belépés");
  const [username, setUsername] = useState("");
  const [emailOrUsername, setEmailOrUsername] = useState(""); // Bejelentkezéshez
  const [email, setEmail] = useState(""); // Regisztrációhoz
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Validáció - Bejelentkezés
    if (action === "Belépés") {
      if (!emailOrUsername || !password) {
        setError("Minden mező kitöltése kötelező!");
        return;
      }
    }

    // Validáció - Regisztráció
    if (action === "Regisztráció") {
      if (!username || !email || !password || !confirmPassword) {
        setError("Minden mező kitöltése kötelező!");
        return;
      }

      if (password !== confirmPassword) {
        setError("A jelszavak nem egyeznek!");
        return;
      }

      if (username.length < 3) {
        setError("A felhasználónév legalább 3 karakter hosszú legyen!");
        return;
      }
    }

    try {
      setLoading(true);

      if (action === "Belépés") {
        const response = await login(emailOrUsername, password);
        console.log("Sikeres bejelentkezés:", response);
        navigate("/");
      } else {
        const response = await register(username, email, password);
        console.log("Sikeres regisztráció:", response);
        setAction("Belépés");
        setError("Regisztráció sikeres! Most jelentkezz be.");
        // Mezők törlése
        setUsername("");
        setEmail("");
        setPassword("");
        setConfirmPassword("");
      }
    } catch (err) {
      setError(err.message || "Hiba történt");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-form">
        <h2>{action}</h2>
        {error && <p className="error-message">{error}</p>}
        
        <form onSubmit={handleSubmit}>
          {action === "Belépés" ? (
            <input
              type="text"
              placeholder="Email cím vagy felhasználónév"
              value={emailOrUsername}
              onChange={(e) => setEmailOrUsername(e.target.value)}
              disabled={loading}
            />
          ) : (
            <>
              <input
                type="text"
                placeholder="Felhasználónév"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={loading}
              />
              <input
                type="email"
                placeholder="Email cím"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
              />
            </>
          )}
          
          <input
            type="password"
            placeholder="Jelszó"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
          />
          
          {action === "Regisztráció" && (
            <input
              type="password"
              placeholder="Jelszó megerősítése"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={loading}
            />
          )}
          
          <button type="submit" disabled={loading}>
            {loading ? "Betöltés..." : action}
          </button>
        </form>

        <p onClick={() => {
          setAction(action === "Belépés" ? "Regisztráció" : "Belépés");
          setError("");
        }}>
          {action === "Belépés"
            ? "Nincs még fiókod? Regisztrálj!"
            : "Már van fiókod? Jelentkezz be!"}
        </p>
      </div>
    </div>
  );
}

export default LoginSignUp;
