import React from "react";
import { useNavigate } from "react-router-dom";
import "./KanakaDurga.css";

const KanakaDurga = () => {
  const navigate = useNavigate();

  return (
    <div className="temple-page">
      <header className="temple-header">
        <h1 className="temple-name">🕉️ Kanaka Durga Temple</h1>
        <button className="home-btn" onClick={() => navigate("/home")}>
          🏠 Home
        </button>
      </header>

      <div className="temple-image-section">
        <img
          src="/images/kanakadurga.jpg"
          alt="Kanaka Durga Temple"
          className="temple-main-image"
        />
      </div>

      <div className="temple-buttons">
        <button
          onClick={() =>
            window.open(
              "https://www.google.com/search?sca_esv=6726afeb3bc5153d&udm=2&q=kanaka+durga+temple",
              "_blank"
            )
          }
          className="temple-btn"
        >
          🌄 View Images
        </button>

        <button
          onClick={() =>
            window.open("https://www.google.com/maps?q=kanaka+durga+temple", "_blank")
          }
          className="temple-btn map"
        >
          📍 View on Map
        </button>

        <button
          onClick={() =>
            window.open("https://kanakadurgamma.org/", "_blank")
          }
          className="temple-btn about"
        >
          🕉️ About Temple
        </button>

        <button
          onClick={() => navigate("/kanakadurga-booking")}
          className="temple-btn darshanam"
        >
          🙏 Book Darshanam
        </button>
      </div>

      <div className="details-section">
        <h2>💰 Darshanam & Service Details</h2>
        <div className="details-grid">
          <div className="detail-card">
            <h3>🕉️ General Darshanam</h3>
            <p>Price: ₹100 per person</p>
            <p>Timings: 4:00 AM – 9:00 PM</p>
          </div>

          <div className="detail-card">
            <h3>🎁 Prasadam</h3>
            <p>Price: ₹40 per packet</p>
            <p>Available at temple counters</p>
          </div>

          <div className="detail-card">
            <h3>🛏️ Accommodation</h3>
            <p>Price: ₹600 per room (max 5 members)</p>
            <p>Check-in: 8:00 AM | Check-out: 8:00 AM</p>
          </div>

          <div className="detail-card">
            <h3>🪔 Seva Services</h3>
            <p>Starting from ₹250 onwards</p>
            <p>Timings vary by Seva type</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KanakaDurga;
