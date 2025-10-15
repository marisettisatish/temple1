import React, { useState } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { QRCodeCanvas } from "qrcode.react";
import { v4 as uuidv4 } from "uuid";
import "./TirumalaBooking.css";

const TirumalaBooking = () => {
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

  // Handle input changes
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

  // Handle member details
  const handleMemberChange = (i, field, value) => {
    const updated = [...formData.memberDetails];
    updated[i][field] = value;
    setFormData({ ...formData, memberDetails: updated });
  };

  // Submit and generate PDF
  const handleSubmit = (e) => {
    e.preventDefault();

    const bookingId = uuidv4().split("-")[0];
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Tirumala Temple Booking Receipt", 20, 20);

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
        serviceType === "Darshanam" ? ["Members", formData.members] : null,
      ].filter(Boolean),
    });

    let y = doc.lastAutoTable.finalY + 10;

    if (serviceType === "Darshanam") {
      autoTable(doc, {
        startY: y,
        head: [["Member Name", "Age"]],
        body: formData.memberDetails.map((m) => [m.name, m.age]),
      });
      y = doc.lastAutoTable.finalY + 10;
    }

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

    if (serviceType === "Accommodation") {
      const roomPrice = 700;
      autoTable(doc, {
        startY: y,
        head: [["Accommodation", "Rooms", "Price"]],
        body: [["Room Booking", formData.accommodationRoom, `₹${roomPrice}`]],
      });
      y = doc.lastAutoTable.finalY + 10;
    }

    let total = 0;
    if (serviceType === "Darshanam") total = formData.members * 300;
    if (serviceType === "Prasadam")
      total = formData.prasadamLaddu * 50 + formData.prasadamPulihora * 40;
    if (serviceType === "Accommodation") total = formData.accommodationRoom * 700;

    doc.text(`Total Amount: ₹${total}`, 20, y + 10);

    const qrCanvas = document.getElementById("qrCode");
    const qrDataUrl = qrCanvas.toDataURL("image/png");
    doc.addImage(qrDataUrl, "PNG", 150, 20, 40, 40);

    doc.save(`TirumalaBooking_${bookingId}.pdf`);
    alert(`✅ Booking Successful! Your Booking ID: ${bookingId}`);
  };

  return (
    <div className="booking-container">
      <h2>Sri Tirumala Temple Booking</h2>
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
        <input name="name" value={formData.name} onChange={handleChange} required />

        <label>Phone:</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          pattern="[0-9]{10}"
          required
        />

        <label>Email:</label>
        <input name="email" value={formData.email} onChange={handleChange} />

        <label>Date of Visit:</label>
        <input type="date" name="date" value={formData.date} onChange={handleChange} required />

        {serviceType === "Darshanam" && (
          <>
            <label>Darshan Type:</label>
            <select name="darshanType" value={formData.darshanType} onChange={handleChange} required>
              <option value="">--Select--</option>
              <option value="General">General</option>
              <option value="Special">Special</option>
              <option value="VIP">VIP</option>
            </select>

            <label>Members (max 5):</label>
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

        {serviceType === "Accommodation" && (
          <>
            <label>Accommodation Rooms (max 1):</label>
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

      <div style={{ display: "none" }}>
        <QRCodeCanvas
          id="qrCode"
          value={`Name:${formData.name}, Phone:${formData.phone}, Date:${formData.date}, Service:${serviceType}`}
          size={128}
          level="H"
        />
      </div>
    </div>
  );
};

export default TirumalaBooking;
