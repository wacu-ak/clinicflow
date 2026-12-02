
import React, { useState } from "react";
import { db } from "./firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

function BookAppointment({ onBack }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    reason: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await addDoc(collection(db, "appointments"), {
        ...formData,
        status: "Pending",
        createdAt: serverTimestamp()
      });

      alert("Appointment booked successfully!");

      setFormData({
        name: "",
        phone: "",
        date: "",
        time: "",
        reason: ""
      });
    } catch (error) {
      console.error("Booking error:", error);
      alert("Could not book appointment.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="appointment-container">
      <h1>Book an Appointment</h1>
      <p>Schedule your visit with our clinic.</p>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <label>Appointment Date</label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <label>Appointment Time</label>
        <input
          type="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          required
        />

        <textarea
          name="reason"
          placeholder="Reason for appointment"
          value={formData.reason}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Booking..." : "Book Appointment"}
        </button>
      </form>

      <button onClick={onBack}>Back</button>
    </div>
  );
}

export default BookAppointment;
