import React from "react";
import { Link } from "react-router-dom";
import "./Mangalagiri.css";

function Mangalagiri() {
  const templeImage = process.env.PUBLIC_URL + "/images/mangalagiri.jpg";

  return (
    <div className="temple-page">
      {/* Header Section */}
      <header className="temple-header">
        <h1 className="temple-title">Sri Lakshmi Narasimha Temple, Mangalagiri</h1>
        <Link to="/home" className="home-btn">🏠 Home</Link>
      </header>

      {/* Hero Image */}
      <div className="temple-image-container">
        <img
          src={templeImage}
          alt="Mangalagiri Temple"
          className="temple-main-image"
        />
      </div>

      {/* Buttons Section */}
      <div className="button-container">
        <a
          href="https://www.google.com/search?sca_esv=6726afeb3bc5153d&udm=2&fbs=AIIjpHxU7SXXniUZfeShr2fp4giZ1Y6MJ25_tmWITc7uy4KIetxLMeWi1u_d0OMRvkClUbalBeyXa8ssyRd_VUj5FQB2E437P4FFzMjjSm-7COSYVAdiv6zRWSLyZYOu5Ful6Gl3gqI13uZrU9_AXYci-QXTsW-JX3OevEWP7GG5X7MRTB7nT43pVI-AUJZW8V1pPG43QX1Gp4ZY-Cr8OdGWXyj8pHc-ow&q=mangalagiri+temple&sa=X&ved=2ahUKEwi6-qvT8KKQAxXUzTgGHcKBMHgQtKgLegQIGBAB&biw=1536&bih=826&dpr=1.25"
          target="_blank"
          rel="noopener noreferrer"
          className="temple-btn"
        >
          📸 View Images
        </a>

        <a
          href="https://www.google.com/maps/dir//Sri+Lakshmi+Narasimha+Swamy+Temple,+Main+Bazar+Rd,+Mangalagiri,+Andhra+Pradesh+522503/@16.4332384,80.5355216,13z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3a35f13f279ee7b9:0xa17e5480990ac8df!2m2!1d80.5684473!2d16.4337829?entry=ttu&g_ep=EgoyMDI1MTAwOC4wIKXMDSoASAFQAw%3D%3D"
          target="_blank"
          rel="noopener noreferrer"
          className="temple-btn"
        >
          🗺️ View Map
        </a>

        <Link to="/mangalagiri-booking" className="temple-btn">
          🛕 Book Darshan
        </Link>

        <a
          href="https://en.wikipedia.org/wiki/Lakshmi_Narasimha_Temple,_Mangalagiri"
          target="_blank"
          rel="noopener noreferrer"
          className="temple-btn"
        >
          🏛 About Temple
        </a>
      </div>

      {/* Price & Timings Section */}
      <div className="price-details">
        <h2>💫 Mangalagiri Temple Services & Prices</h2>
        <ul>
          <li><strong>Darshan Ticket:</strong> ₹50 – ₹200</li>
          <li><strong>Seva Services:</strong> ₹200 – ₹1,500</li>
          <li><strong>Prasadam (Laddu):</strong> ₹30 per laddu</li>
          <li><strong>Accommodation:</strong> ₹700 – ₹2,000 per night</li>
          <li><strong>Abhishekam / Archana:</strong> ₹300 – ₹800</li>
          <li><strong>Temple Timings:</strong> 6:00 AM – 8:00 PM</li>
        </ul>
      </div>
    </div>
  );
}

export default Mangalagiri;
