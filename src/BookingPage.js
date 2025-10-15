// src/BookingPage.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Booking.css";

function BookingPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    service: "",
    date: "",
    persons: 1,
  });

  const [prices] = useState({
    darshanam: 500,
    seva: 1000,
    prasadam: 200,
    accommodation: 1500,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.service || !form.date) {
      alert("Please select all details!");
      return;
    }
    const total = prices[form.service] * form.persons;
    navigate("/payment", { state: { ...form, total } });
  };

  return (
    <div className="booking-container">
      <h2>Temple Booking</h2>

      <label>Select Service:</label>
      <select name="service" value={form.service} onChange={handleChange}>
        <option value="">-- Choose --</option>
        <option value="darshanam">Darshanam</option>
        <option value="seva">Seva</option>
        <option value="prasadam">Prasadam</option>
        <option value="accommodation">Accommodation</option>
      </select>

      <label>Date:</label>
      <input type="date" name="date" value={form.date} onChange={handleChange} />

      <label>No. of Persons:</label>
      <input
        type="number"
        name="persons"
        value={form.persons}
        min="1"
        onChange={handleChange}
      />

      {form.service && (
        <p className="price">
          Price per person: ₹{prices[form.service]} <br />
          Total: ₹{prices[form.service] * form.persons}
        </p>
      )}

      <button onClick={handleSubmit}>Proceed to Payment</button>
    </div>
  );
}

export default BookingPage;
