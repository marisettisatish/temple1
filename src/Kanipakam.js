import React from "react";
import { Link } from "react-router-dom";
import "./Kanipakam.css";

function Kanipakam() {
  const templeImage = process.env.PUBLIC_URL + "/images/kanipakam.jpg";

  return (
    <div className="temple-page">
      {/* Header Section */}
      <header className="temple-header">
        <h1 className="temple-title">Vinayaka Temple, Kanipakam</h1>
        <Link to="/home" className="home-btn">🏠 Home</Link>
      </header>

      {/* Hero Image */}
      <div className="temple-image-container">
        <img
          src={templeImage}
          alt="Kanipakam Temple"
          className="temple-main-image"
        />
      </div>

      {/* Buttons Section */}
      <div className="button-container">
        <a
          href="https://www.google.com/search?sca_esv=6726afeb3bc5153d&udm=2&fbs=AIIjpHxU7SXXniUZfeShr2fp4giZ1Y6MJ25_tmWITc7uy4KIetxLMeWi1u_d0OMRvkClUbalBeyXa8ssyRd_VUj5FQB2q_8y2WrDL2IgCAXaSQ3_zYrjWvpf9-QlhQU4Z6-vjWetaZ6AHIcpt0_zYkg0AsL4o5STFjwnqC-OZyjWLeDcIawphLHroHHvL4CrJmSsNpO6ZesGLcqOoefoWEdKO05NxcvwnQ&q=kanipakam+vinayaka+temple+chittoor&sa=X&ved=2ahUKEwikna_n8qKQAxVwxzgGHSxbLbsQtKgLegQIGRAB&biw=1536&bih=826&dpr=1.25"
          target="_blank"
          rel="noopener noreferrer"
          className="temple-btn"
        >
          📸 View Images
        </a>

        <a
          href="https://www.google.com/maps/dir//72HM%2B2GV+Vinayaka+Temple,Kanipakam,+Kanipakam+Rd,+Kanipakam,+Andhra+Pradesh+517131/@13.2775044,79.0313857,17z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3bad5f602bbf7303:0x4b8e80a16541a501!2m2!1d79.0337961!2d13.2776222?entry=ttu&g_ep=EgoyMDI1MTAwOC4wIKXMDSoASAFQAw%3D%3D"
          target="_blank"
          rel="noopener noreferrer"
          className="temple-btn"
        >
          🗺️ View Map
        </a>

        <Link to="/kanipakam-booking" className="temple-btn">
          🛕 Book Darshan
        </Link>

        <a
          href="https://en.wikipedia.org/wiki/Vinayaka_Temple,_Kanipakam"
          target="_blank"
          rel="noopener noreferrer"
          className="temple-btn"
        >
          🏛 About Temple
        </a>
      </div>

      {/* Price & Timings Section */}
      <div className="price-details">
        <h2>💫 Kanipakam Temple Services & Prices</h2>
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

export default Kanipakam;
