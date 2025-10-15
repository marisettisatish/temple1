import React from "react";
import { Link } from "react-router-dom";
import "./Srisailam.css";

function Srisailam() {
  const templeImage = process.env.PUBLIC_URL + "/images/srisailam.jpg";

  return (
    <div className="temple-page">
      {/* Header Section */}
      <header className="temple-header">
        <h1 className="temple-title">Srisailam Temple, Andhra Pradesh</h1>
        <Link to="/home" className="home-btn">🏠 Home</Link>
      </header>

      {/* Hero Image */}
      <div className="temple-image-container">
        <img
          src={templeImage}
          alt="Srisailam Temple"
          className="temple-main-image"
        />
      </div>

      {/* Buttons Section */}
      <div className="button-container">
        <a
          href="https://www.google.com/search?sca_esv=bb9df24a8a66a229&udm=2&fbs=AIIjpHxU7SXXniUZfeShr2fp4giZ1Y6MJ25_tmWITc7uy4KIetxLMeWi1u_d0OMRvkClUba76WL62NDKV-tuv6_wPYBC9v7ob7zIjaDzKC7u3qUzfD7e7YM11gPmU080OmUCW2ra6dnp670CRAaKtkLzGbsTDSqnsqGdRqpRgn7m8J8sRSSZQGr1gsZNygXo3gegFkXRGx97PLV94iHXkSHBuVAPRbU0rg&q=srisailam&sa=X&ved=2ahUKEwjar4T19KKQAxVsR2wGHafsNb8QtKgLegQIFhAB&biw=1536&bih=826&dpr=1.25"
          target="_blank"
          rel="noopener noreferrer"
          className="temple-btn"
        >
          📸 View Images
        </a>

        <a
          href="https://www.google.com/maps/dir//Srisailam,+Andhra+Pradesh+518101/@16.0750887,78.8504302,14z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3bb5656d70792343:0xb2342e1f2ed1834b!2m2!1d78.8726842!2d16.0737457?entry=ttu&g_ep=EgoyMDI1MTAwOC4wIKXMDSoASAFQAw%3D%3D"
          target="_blank"
          rel="noopener noreferrer"
          className="temple-btn"
        >
          🗺️ View Map
        </a>

        <Link to="/srisailam-booking" className="temple-btn">
          🛕 Book Darshan
        </Link>

        <a
          href="https://en.wikipedia.org/wiki/Srisailam"
          target="_blank"
          rel="noopener noreferrer"
          className="temple-btn"
        >
          🏛 About Temple
        </a>
      </div>

      {/* Price & Timings Section */}
      <div className="price-details">
        <h2>💫 Srisailam Temple Services & Prices</h2>
        <ul>
          <li><strong>Darshan Ticket:</strong> ₹50 – ₹250</li>
          <li><strong>Seva Services:</strong> ₹300 – ₹2,000</li>
          <li><strong>Prasadam (Laddu):</strong> ₹40 per laddu</li>
          <li><strong>Accommodation:</strong> ₹800 – ₹3,000 per night</li>
          <li><strong>Abhishekam / Archana:</strong> ₹400 – ₹1,000</li>
          <li><strong>Temple Timings:</strong> 5:30 AM – 9:30 PM</li>
        </ul>
      </div>
    </div>
  );
}

export default Srisailam;
