import React, { useState } from "react";
import { db } from "./firebase";
import {
  collection,
  getDocs,
  query,
  where
} from "firebase/firestore";

function MyAppointments({ onBack }) {
  const [phone, setPhone] = useState("");
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const findAppointments = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSearched(true);

    try {
      const q = query(
        collection(db, "appointments"),
        where("phone", "==", phone)
      );

      const snapshot = await getDocs(q);

      setAppointments(
        snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data()
        }))
      );
    } catch (error) {
      console.error("Error fetching appointments:", error);
      alert("Could not retrieve appointments.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="appointments-container">
      <h1>My Appointments</h1>
      <p>Enter your phone number to find your bookings.</p>

      <form onSubmit={findAppointments}>
        <input
          type="tel"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Searching..." : "Find Appointments"}
        </button>
      </form>

      {searched && appointments.length === 0 && !loading && (
        <p>No appointments found.</p>
      )}

      {appointments.map((appointment) => (
        <div key={appointment.id} className="appointment-card">
          <h3>{appointment.name}</h3>
          <p>Date: {appointment.date}</p>
          <p>Time: {appointment.time}</p>
          <p>Reason: {appointment.reason}</p>
          <p>Status: {appointment.status}</p>
        </div>
      ))}

      <button onClick={onBack}>Back</button>
    </div>
  );
}

export default MyAppointments;
