import React from "react";

export default function Upload() {
  return (
    <div className="upload-container">
      <h2>Film Feltöltése</h2>
      <form className="upload-form">
        <div className="form-group">
          <label htmlFor="title">Film címe:</label>
          <input type="text" id="title" name="title" required />
        </div>
        <div className="form-group">
          <label htmlFor="director">Rendező:</label>
          <input type="text" id="director" name="director" required />
        </div>
        <div className="form-group">
          <label htmlFor="year">Kiadás éve:</label>
            <input type="number" id="year" name="year" required />
        </div>
        <div className="form-group">
          <label htmlFor="description">Leírás:</label>
            <textarea id="description" name="description" required></textarea>
        </div>
        <div className="form-group">
            <label htmlFor="poster">Plakát URL:</label>
            <input type="url" id="poster" name="poster" />
        </div>
        <button type="submit" className="submit-btn">Feltöltés</button>
      </form>
    </div>
  );
}