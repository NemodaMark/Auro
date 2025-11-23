// ...new file...
import React from "react";
import "../styles/Settings.css";

export default function Settings({ theme, setTheme, inline = false }) {
  const handleToggle = (e) => {
    setTheme(e.target.checked ? "dark" : "light");
  };

  if (inline) {
    // kompakt, vízszintes csúszka a profildropdown-hoz
    return (
      <div className="settings-inline-container">
        <label className="settings-switch">
          <input
            type="checkbox"
            checked={theme === "dark"}
            onChange={handleToggle}
            className="settings-switch-input"
            aria-label="Sötét mód"
          />
          <span className="settings-switch-track" />
          <span className="settings-switch-thumb" />
        </label>
        <span className="settings-inline-label">{theme === "dark" ? "Sötét" : "Világos"}</span>
      </div>
    );
  }

  // teljes oldal
  return (
    <div className="settings-page">
      <h1>Beállítások</h1>
      <div className="setting-row">
        <label> Téma </label>
        <label className="settings-switch">
          <input
            type="checkbox"
            checked={theme === "dark"}
            onChange={handleToggle}
            className="settings-switch-input"
            aria-label="Sötét mód"
          />
          <span className="settings-switch-track" />
          <span className="settings-switch-thumb" />
        </label>
      </div>
    </div>
  );
}