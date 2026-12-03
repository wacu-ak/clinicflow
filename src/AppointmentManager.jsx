import React, { useEffect, useState } from "react";
import { db } from "./firebase";
import {
  collection,
  onSnapshot,
  doc,
  updateDoc
} from "firebase/firestore";

import { doc, updateDoc } from "firebase/firestore";

const updatePatientStatus = async (id, newStatus) => {
  try {
    await updateDoc(doc(db, "patients", id), {
      status: newStatus
    });
  } catch (error) {
    console.error("Error updating patient:", error);
  }
};

import { doc, deleteDoc } from "firebase/firestore";

const deletePatient = async (id) => {
  try {
    await deleteDoc(doc(db, "patients", id));
  } catch (error) {
    console.error("Error deleting patient:", error);
  }
};


function AppointmentsManager() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "appointments"),
      (snapshot) => {
        setAppointments(
          snapshot.docs.map((document) => ({
            id: document.id,
            ...document.data()
          }))
        );
      },
      (error) => console.error(error)
    );

    return () => unsubscribe();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await updateDoc(doc(db, "appointments", id), { status });
    } catch (error) {
      console.error(error);
      alert("Could not update appointment.");
    }
  };

  return (
    <div>
      <h2>Appointment Management</h2>

      {appointments.length === 0 ? (
        <p>No appointments booked yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Patient</th>
              <th>Phone</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>Update</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map((appointment) => (
              <tr key={appointment.id}>
                <td>{appointment.name}</td>
                <td>{appointment.phone}</td>
                <td>{appointment.date}</td>
                <td>{appointment.time}</td>
                <td>{appointment.status}</td>
                <td>
                  <select
                    value={appointment.status}
                    onChange={(e) =>
                      updateStatus(appointment.id, e.target.value)
                    }
                  >
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AppointmentsManager;
