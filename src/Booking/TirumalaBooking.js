import React, { useState } from "react";
import "./Booking.css";

const TirumalaBooking = () => {
  const [amount, setAmount] = useState(0);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const handleBooking = () => {
    if (amount > 0) {
      setBookingSuccess(true);
    } else {
      alert("Please select an amount to proceed.");
    }
  };

  return (
    <div className="booking-container">
      <h1>Tirumala Darshan Booking</h1>
      <p>Select amount for Darshan:</p>

      <div className="amount-options">
        <button onClick={() => setAmount(50)}>₹50</button>
        <button onClick={() => setAmount(100)}>₹100</button>
        <button onClick={() => setAmount(200)}>₹200</button>
      </div>

      <h2>Selected Amount: ₹{amount}</h2>

      <button className="pay-button" onClick={handleBooking}>
        Pay Now
      </button>

      {bookingSuccess && (
        <div className="confirmation">
          <h2>Booking Confirmed!</h2>
          <p>You have successfully booked Tirumala Darshan for ₹{amount}.</p>
        </div>
      )}
    </div>
  );
};

export default TirumalaBooking;
