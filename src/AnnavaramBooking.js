import React, { useState } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { QRCodeCanvas } from "qrcode.react";
import { v4 as uuidv4 } from "uuid";
import "./AnnavaramBooking.css";

const AnnavaramBooking = () => {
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

  // handle input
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

  const handleMemberChange = (i, field, value) => {
    const updatedMembers = [...formData.memberDetails];
    updatedMembers[i][field] = value;
    setFormData({ ...formData, memberDetails: updatedMembers });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const doc = new jsPDF();
    const bookingId = uuidv4().split("-")[0];

    doc.setFontSize(18);
    doc.text("Sri Annavaram Temple Booking", 20, 20);
    doc.setFontSize(12);

    // main info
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

    // members table
    if (serviceType === "Darshanam") {
      autoTable(doc, {
        startY: y,
        head: [["Member Name", "Age"]],
        body: formData.memberDetails.map((m) => [m.name, m.age]),
      });
      y = doc.lastAutoTable.finalY + 10;
    }

    // prasadam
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

    // accommodation
    if (serviceType === "Accommodation") {
      const accomPrice = 1200;
      const accomTotal = formData.accommodationRoom * accomPrice;

      autoTable(doc, {
        startY: y,
        head: [["Accommodation", "Rooms", "Price"]],
        body: [["Room Booking", formData.accommodationRoom, `₹${accomTotal}`]],
      });
      y = doc.lastAutoTable.finalY + 10;
    }

    // total
    let totalAmount = 0;
    if (serviceType === "Darshanam") totalAmount = formData.members * 200;
    if (serviceType === "Prasadam")
      totalAmount = formData.prasadamLaddu * 50 + formData.prasadamPulihora * 40;
    if (serviceType === "Accommodation") totalAmount = formData.accommodationRoom * 1200;

    doc.text(`Total Amount: ₹${totalAmount}`, 20, y + 10);

    const qrCanvas = document.getElementById("qrCode");
    const qrDataUrl = qrCanvas.toDataURL("image/png");
    doc.addImage(qrDataUrl, "PNG", 150, 20, 40, 40);

    doc.save(`AnnavaramBooking_${bookingId}.pdf`);
    alert(
      `✅ Booking successful!\nBooking ID: ${bookingId}\nPlease pay ₹${totalAmount} manually at the temple counter.`
    );
  };

  return (
    <div className="booking-container">
      <h2>Sri Annavaram Temple Booking</h2>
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

        {/* Darshanam Section */}
        {serviceType === "Darshanam" && (
          <>
            <label>Darshan Type:</label>
            <select name="darshanType" value={formData.darshanType} onChange={handleChange}>
              <option value="">--Select--</option>
              <option value="General">General</option>
              <option value="Special">Special</option>
              <option value="VIP">VIP</option>
            </select>

            <label>Members (1-5):</label>
            <input
              type="number"
              name="members"
              min="1"
              max="5"
              value={formData.members}
              onChange={handleChange}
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
              min="0"
              max="5"
              value={formData.prasadamLaddu}
              onChange={handleChange}
            />
            <label>Pulihora (max 5):</label>
            <input
              type="number"
              name="prasadamPulihora"
              min="0"
              max="5"
              value={formData.prasadamPulihora}
              onChange={handleChange}
            />
          </>
        )}

        {/* Accommodation Section */}
        {serviceType === "Accommodation" && (
          <>
            <label>Rooms (each for 5 members max):</label>
            <input
              type="number"
              name="accommodationRoom"
              min="1"
              max="1"
              value={formData.accommodationRoom}
              onChange={handleChange}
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
          value={`Name:${formData.name}, Phone:${formData.phone}, Service:${serviceType}, Members:${formData.members}`}
          size={128}
          level="H"
        />
      </div>
    </div>
  );
};

export default AnnavaramBooking;
