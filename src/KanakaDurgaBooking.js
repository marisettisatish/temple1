import React, { useState } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { QRCodeCanvas } from "qrcode.react";
import { v4 as uuidv4 } from "uuid";
import "./KanakaDurgaBooking.css";

const KanakaDurgaBooking = () => {
  const [serviceType, setServiceType] = useState("Darshanam");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    darshanType: "",
    members: 1,
    memberDetails: [{ name: "", age: "" }],
    prasadamLaddu: 0,
    prasadamPulihora: 0,
    accommodationRoom: 1,
  });

  // Handle main form changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "members") {
      let count = parseInt(value);
      if (isNaN(count) || count < 1) count = 1;
      if (count > 5) count = 5;
      const newMemberDetails = Array.from(
        { length: count },
        (_, i) => formData.memberDetails[i] || { name: "", age: "" }
      );
      setFormData({ ...formData, members: count, memberDetails: newMemberDetails });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // Handle individual member changes
  const handleMemberChange = (i, field, value) => {
    const updatedMembers = [...formData.memberDetails];
    updatedMembers[i][field] = value;
    setFormData({ ...formData, memberDetails: updatedMembers });
  };

  // Generate PDF
  const handleSubmit = (e) => {
    e.preventDefault();

    const doc = new jsPDF();
    const bookingId = uuidv4().split("-")[0];

    doc.setFontSize(18);
    doc.text("Sri Kanaka Durga Temple Booking", 20, 20);
    doc.setFontSize(12);

    // Main Booking Table
    autoTable(doc, {
      startY: 30,
      head: [["Field", "Details"]],
      body: [
        ["Booking ID", bookingId],
        ["Name", formData.name],
        ["Phone", formData.phone],
        ["Email", formData.email],
        ["Date of Visit", formData.date],
        ["Service Type", serviceType],
        serviceType === "Darshanam" ? ["Darshan Type", formData.darshanType] : null,
        serviceType === "Darshanam" ? ["Number of Members", formData.members] : null,
      ].filter(Boolean),
    });

    let y = doc.lastAutoTable.finalY + 10;

    // Members table
    if (serviceType === "Darshanam") {
      autoTable(doc, {
        startY: y,
        head: [["Member Name", "Age"]],
        body: formData.memberDetails.map((m) => [m.name, m.age]),
      });
      y = doc.lastAutoTable.finalY + 10;
    }

    // Prasadam
    if (serviceType === "Prasadam") {
      const ladduPrice = 50;
      const pulihoraPrice = 40;
      const ladduTotal = formData.prasadamLaddu * ladduPrice;
      const pulihoraTotal = formData.prasadamPulihora * pulihoraPrice;

      autoTable(doc, {
        startY: y,
        head: [["Item", "Qty", "Price"]],
        body: [
          ["Laddu", formData.prasadamLaddu, `₹${ladduTotal}`],
          ["Pulihora", formData.prasadamPulihora, `₹${pulihoraTotal}`],
        ],
      });
      y = doc.lastAutoTable.finalY + 10;
    }

    // Accommodation
    if (serviceType === "Accommodation") {
      const accomPrice = 1000;
      const accomTotal = formData.accommodationRoom * accomPrice;
      autoTable(doc, {
        startY: y,
        head: [["Accommodation", "Rooms", "Price"]],
        body: [["Room Booking", formData.accommodationRoom, `₹${accomTotal}`]],
      });
      y = doc.lastAutoTable.finalY + 10;
    }

    // Total Amount
    let totalAmount = 0;
    if (serviceType === "Darshanam") totalAmount = formData.members * 200;
    if (serviceType === "Prasadam")
      totalAmount = formData.prasadamLaddu * 50 + formData.prasadamPulihora * 40;
    if (serviceType === "Accommodation") totalAmount = formData.accommodationRoom * 1000;

    doc.text(`Total Amount: ₹${totalAmount}`, 20, y + 10);

    // QR Code
    const qrCanvas = document.getElementById("qrCode");
    const qrDataUrl = qrCanvas.toDataURL("image/png");
    doc.addImage(qrDataUrl, "PNG", 150, 20, 40, 40);

    doc.save(`KanakaDurgaBooking_${bookingId}.pdf`);
    alert(`Booking successful! Booking ID: ${bookingId}. Please pay manually at the temple.`);
  };

  return (
    <div className="booking-container">
      <h2>Sri Kanaka Durga Temple Booking</h2>

      <button className="back-btn" onClick={() => window.history.back()}>
        🏠 Back to Temple
      </button>

      <label>Service Type</label>
      <select value={serviceType} onChange={(e) => setServiceType(e.target.value)}>
        <option value="Darshanam">Darshanam</option>
        <option value="Prasadam">Prasadam</option>
        <option value="Accommodation">Accommodation</option>
      </select>

      <form className="booking-form" onSubmit={handleSubmit}>
        <label>Name:</label>
        <input type="text" name="name" value={formData.name} onChange={handleChange} required />

        <label>Phone:</label>
        <input type="tel" name="phone" value={formData.phone} onChange={handleChange} pattern="[0-9]{10}" required />

        <label>Email:</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange} />

        <label>Date of Visit:</label>
        <input type="date" name="date" value={formData.date} onChange={handleChange} required />

        {/* Darshanam Section */}
        {serviceType === "Darshanam" && (
          <>
            <label>Darshan Type:</label>
            <select name="darshanType" value={formData.darshanType} onChange={handleChange} required>
              <option value="">--Select--</option>
              <option value="General">General</option>
              <option value="Special">Special</option>
              <option value="VIP">VIP</option>
            </select>

            <label>Number of Members (max 5):</label>
            <input
              type="number"
              name="members"
              value={formData.members}
              onChange={handleChange}
              min="1"
              max="5"
              required
            />

            {formData.memberDetails.map((m, i) => (
              <div className="member-inputs" key={i}>
                <input
                  placeholder={`Member ${i + 1} Name`}
                  value={m.name}
                  onChange={(e) => handleMemberChange(i, "name", e.target.value)}
                  required
                />
                <input
                  placeholder="Age"
                  value={m.age}
                  onChange={(e) => handleMemberChange(i, "age", e.target.value)}
                  required
                />
              </div>
            ))}
          </>
        )}

        {/* Prasadam Section */}
        {serviceType === "Prasadam" && (
          <>
            <label>Laddu (max 5):</label>
            <input
              type="number"
              name="prasadamLaddu"
              value={formData.prasadamLaddu}
              onChange={handleChange}
              min="0"
              max="5"
            />
            <label>Pulihora (max 5):</label>
            <input
              type="number"
              name="prasadamPulihora"
              value={formData.prasadamPulihora}
              onChange={handleChange}
              min="0"
              max="5"
            />
          </>
        )}

        {/* Accommodation Section */}
        {serviceType === "Accommodation" && (
          <>
            <label>Accommodation Rooms (1 room max 5 members):</label>
            <input
              type="number"
              name="accommodationRoom"
              value={formData.accommodationRoom}
              onChange={handleChange}
              min="1"
              max="1"
            />
          </>
        )}

        <button type="submit" className="submit-btn">
          Generate PDF & Booking
        </button>
      </form>

      {/* Hidden QR Code */}
      <div style={{ display: "none" }}>
        <QRCodeCanvas
          id="qrCode"
          value={`Name:${formData.name}, Phone:${formData.phone}, Date:${formData.date}, Service:${serviceType}, Members:${formData.members}`}
          size={128}
          level="H"
        />
      </div>
    </div>
  );
};

export default KanakaDurgaBooking;
