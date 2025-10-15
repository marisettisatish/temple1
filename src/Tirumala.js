import React from "react";
import { useNavigate } from "react-router-dom";
import "./Tirumala.css";

const Tirumala = () => {
  const navigate = useNavigate();

  return (
    <div className="temple-page">
      {/* Header */}
      <header className="temple-header">
        <h1 className="temple-name">🕉️ Tirumala Temple</h1>
        <button className="home-btn" onClick={() => navigate("/home")}>
          🏠 Home
        </button>
      </header>

      {/* Temple Image */}
      <div className="temple-image-section">
        <img
          src="/images/tirumala.jpg"
          alt="Tirumala Temple"
          className="temple-main-image"
        />
      </div>

      {/* Buttons */}
      <div className="temple-buttons">
        <button
          onClick={() =>
            window.open(
              "https://www.google.com/search?sca_esv=6726afeb3bc5153d&udm=2&q=tirumala+temple",
              "_blank"
            )
          }
          className="temple-btn"
        >
          🌄 View Images
        </button>

        <button
          onClick={() =>
            window.open("https://www.google.com/maps?q=tirumala+temple", "_blank")
          }
          className="temple-btn map"
        >
          📍 View on Map
        </button>

        <button
          onClick={() => window.open("https://www.tirumala.org/#", "_blank")}
          className="temple-btn about"
        >
          🕉️ About Temple
        </button>

        <button
          onClick={() => navigate("/tirumala-booking")}
          className="temple-btn darshanam"
        >
          🙏 Book Darshanam
        </button>
      </div>

      {/* Details Section */}
      <div className="details-section">
        <h2>💰 Darshanam & Service Details</h2>
        <div className="details-grid">
          <div className="detail-card">
            <h3>🕉️ General Darshanam</h3>
            <p>Price: ₹300 per person</p>
            <p>Timings: 5:00 AM - 9:00 PM</p>
          </div>

          <div className="detail-card">
            <h3>🎁 Prasadam</h3>
            <p>Price: ₹50 per packet</p>
            <p>Available at Laddu counters</p>
          </div>

          <div className="detail-card">
            <h3>🛏️ Accommodation</h3>
            <p>Price: ₹700 per room (max 5 members)</p>
            <p>Check-in: 8:00 AM | Check-out: 8:00 AM</p>
          </div>

          <div className="detail-card">
            <h3>🪔 Seva Services</h3>
            <p>Starting from ₹500 onwards</p>
            <p>Timings vary by Seva type</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tirumala;
