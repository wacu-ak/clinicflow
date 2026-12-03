import { useState } from "react";
import { db } from "./firebase";
import {
  collection,
  addDoc,
  serverTimestamp
} from "firebase/firestore";
import BookAppointment from "./BookAppointment";
import MyAppointments from "./MyAppointments";

function PatientPortal({ onBackToLogin }) {
  const [showAppointments, setShowAppointments] = useState(false);
  const [showBooking, setShowBooking] = useState(false); 
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [reason, setReason] = useState("");
  const [queueNumber, setQueueNumber] = useState(null);

  const registerPatient = async (e) => {
    e.preventDefault();

    const newPatient = {
      name,
      phone,
      reason,
      status: "Waiting",
      queueNumber: Date.now(),
      createdAt: serverTimestamp()
    };

    try {
      const docRef = await addDoc(
        collection(db, "patients"),
        newPatient
      );

      setQueueNumber(newPatient.queueNumber);
      setName("");
      setPhone("");
      setReason("");

    } catch (error) {
      console.error("Registration failed:", error);
      alert("Could not register. Please try again.");
    }
  };
  if (showAppointments) {
  return (
    <MyAppointments
      onBack={() => setShowAppointments(false)}
    />
  );
}
  if (showBooking) {
  return (
    <BookAppointment
      onBack={() => setShowBooking(false)}
    />
  );
} 
  return (
    <div className="patient-portal">
      <h1>ClinicFlow</h1>
      <h2>Patient Registration</h2>
      <button onClick={() => setShowBooking(true)}>
  Book an Appointment
      </button>
     <button onClick={() => setShowAppointments(true)}>
  My Appointments
</button>
      <p>Welcome! Register your visit below.</p>
    <button onClick={onBackToLogin}> 
        Back to Login
    </button>
      {queueNumber ? (
        <div>
        
          <h3>Registration Successful!</h3>
          <p>Your queue number is:</p>
          <h1>{queueNumber}</h1>
          <button onClick={() => setQueueNumber(null)}>
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={registerPatient}>
          <label>Full Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="Enter your full name"
          />

          <label>Phone Number</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            placeholder="Enter your phone number"
          />

          <label>Reason for Visit</label>
          <input
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            required
            placeholder="Reason for visiting"
          />

          <button type="submit">
            Register
          </button>
        </form>
      )}
    </div>
  );
}

export default PatientPortal;
