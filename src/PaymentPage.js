// src/PaymentPage.js
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./PaymentPage.css";

function PaymentPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const booking = location.state;

  const handlePayment = () => {
    alert("Payment Successful ✅\nBooking Confirmed!");
    navigate("/");
  };

  return (
    <div className="payment-container">
      <h2>Payment Page</h2>
      {booking ? (
        <div>
          <p>Service: {booking.service}</p>
          <p>Date: {booking.date}</p>
          <p>No. of Persons: {booking.persons}</p>
          <h3>Total Amount: ₹{booking.total}</h3>

          <button onClick={handlePayment}>Pay Now</button>
        </div>
      ) : (
        <p>No booking details found!</p>
      )}
    </div>
  );
}

export default PaymentPage;
