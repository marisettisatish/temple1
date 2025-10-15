import React, { useState } from "react";
import "./Temple.css";

const KanakaDurgaBooking = () => {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [tickets, setTickets] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && date && tickets > 0) {
      setSubmitted(true);
    } else {
      alert("Please fill all fields correctly!");
    }
  };

  return (
    <div className="temple-container">
      <h1>Kanaka Durga Temple Darshan Booking</h1>
      {!submitted ? (
        <form onSubmit={handleSubmit}>
          <label>
            Name:
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>
          <br />
          <label>
            Darshan Date:
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </label>
          <br />
          <label>
            Number of Tickets:
            <input
              type="number"
              min="1"
              value={tickets}
              onChange={(e) => setTickets(e.target.value)}
              required
            />
          </label>
          <br />
          <button type="submit">Book Now</button>
        </form>
      ) : (
        <div>
          <h2>Booking Confirmed ✅</h2>
          <p><b>Name:</b> {name}</p>
          <p><b>Date:</b> {date}</p>
          <p><b>Tickets:</b> {tickets}</p>
          <p>Thank you for booking! 🙏</p>
        </div>
      )}
    </div>
  );
};

export default KanakaDurgaBooking;
