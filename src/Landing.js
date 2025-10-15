import React from "react";
import { Link } from "react-router-dom";
import "./Landing.css"; // custom CSS

function Landing() {
  return (
    <div className="landing-container">
      {/* Header */}
      <header>
        <h1 className="title">Book My Seva App</h1>
      </header>

      {/* Middle Button */}
      <main>
        <Link to="/home">
          <button className="open-btn">Open Home</button>
        </Link>
      </main>

      {/* Footer with scrolling names */}
      <footer>
        <div className="scroll-container">
          <p>
            M. Satish (Team Lead) • T. Venkat • P. Rama • P. Kotayya • R. Sukumar • P. S. P. Varma • J. Ravi
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Landing;
