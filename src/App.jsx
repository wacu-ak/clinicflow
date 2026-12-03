import { useState, useEffect } from "react";
import { db, auth } from "./firebase";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged
} from "firebase/auth";

import {
  collection,
  addDoc,
  onSnapshot,
  updateDoc,
  doc,
  serverTimestamp
} from "firebase/firestore";

import "./App.css";
import PatientPortal from "./PatientPortal";
import AppointmentsManager from "./AppointmentManager";
const googleProvider = new GoogleAuthProvider();



function App() {
  const [user, setUser] = useState(null);
  useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
    setUser(currentUser);
  });

  return () => unsubscribe();
}, []);
  const [view, setView] = useState("login");
  const [activeTab, setActiveTab] = useState("overview");
  const handleGoogleSignIn = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);

    setUser(result.user);

    alert(`Welcome to ClinicFlow, ${result.user.displayName}!`);
  } catch (error) {
    console.error("Google Sign-In Error:", error);
    alert("Google sign-in failed: " + error.message);
  }
}

  const handleCallNext = async () => {
  const nextPatient = patients.find(
    (patient) => patient.status === "Waiting"
  );

  if (!nextPatient) {
    alert("There are no patients waiting.");
    return;
  }

  try {
    await updateDoc(doc(db, "patients", nextPatient.id), {
      status: "Serving"
    });

    setPatients((previousPatients) =>
      previousPatients.map((patient) =>
        patient.id === nextPatient.id
          ? { ...patient, status: "Serving" }
          : patient
      )
    );
  } catch (error) {
    console.error("Could not call next patient:", error);
    alert("Unable to call the next patient.");

  const [view, setView] = useState("home");
  }
};


  const [patients, setPatients] = useState([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [reason, setReason] = useState("");



useEffect(() => {
  const unsubscribe = onSnapshot(
    collection(db, "patients"),
    (snapshot) => {
      const savedPatients = snapshot.docs.map((item) => ({
        id: item.id,
        ...item.data()
      }));

      setPatients(savedPatients);
    },
    (error) => {
      console.error("Error fetching patients:", error);
    }
  );

  return () => unsubscribe();
}, []);



async function registerPatient(e) {
  e.preventDefault();

  const newPatient = {
    name: name,
    phone: phone,
    reason: reason,
    status: "Waiting",
    queueNumber: patients.length + 1,
    createdAt: serverTimestamp()
  };

  try {
    const docRef = await addDoc(
      collection(db, "patients"),
      newPatient
    );

    setPatients((previousPatients) => [
      ...previousPatients,
      {
        ...newPatient,
        id: docRef.id
      }
    ]);

    setName("");
    setPhone("");
    setReason("");

    alert("Patient registered successfully!");

  } catch (error) {
    console.error("Firebase error:", error);
    alert("Patient registration failed: " + error.message);
  }


}
  
  async function updatePatient(id) {
  try {
    await updateDoc(doc(db, "patients", id), {
      status: "Completed"
    });

    setPatients((previousPatients) =>
      previousPatients.map((patient) =>
        patient.id === id
          ? { ...patient, status: "Completed" }
          : patient
      )
    );
  } catch (error) {
    console.error("Error updating patient:", error);
    alert("Could not update patient status.");
  }
}

 if (view === "patient") {
  return <PatientPortal onBackToLogin={() => setView("login")} />;
}

if (!user) {
  return (
    <div className="auth-container">
      <h1>ClinicFlow</h1>
      <p>Welcome to your clinic management system.</p>

      <h2>How would you like to continue?</h2>

      <button onClick={() => setView("patient")}>
        Patient Portal
      </button>

      <button onClick={handleGoogleSignIn}>
        Reception Staff Login
      </button>
    </div>
  );
}
 
 const handleLogout = async () => {
  try {
    await signOut(auth);
    setUser(null);
  } catch (error) {
    console.error("Logout failed:", error);
  }
  };

  return (
    <div className="app-shell">

      <aside className="sidebar">
        <h2>ClinicFlow</h2>

       <nav>
   <button
    className={activeTab === "overview" ? "active" : ""}
    onClick={() => setActiveTab("overview")}
   >
    Overview
   </button>

   <button
    className={activeTab === "patients" ? "active" : ""}
    onClick={() => setActiveTab("patients")}
   >
    Patients
   </button>

   <button
    className={activeTab === "queue" ? "active" : ""}
    onClick={() => setActiveTab("queue")}
   >
    Patient Queue
   </button>
       </nav> 

        <small>Reception Staff</small>
      </aside>

      <main className="main-content">

        <header className="topbar">
  <h1>Reception Dashboard</h1>
  <p>Welcome back!</p>
  <button onClick={handleCallNext}>
  Call Next Patient
    </button>
  <button onClick={handleLogout}>
    Logout
  </button>
</header>

{activeTab === "overview" && (
  <>
    <AppointmentsManager />

    <section className="welcome">
      <div>
        <h2>Welcome to ClinicFlow</h2>
        <p>Manage your patients and keep track of their visits.</p>
      </div>
    </section>

    <section className="form-panel">
      <h3>Today's Overview</h3>
      <p>Total registered patients: {patients.length}</p>
      <p>
        Patients waiting:{" "}
        {patients.filter((patient) => patient.status === "Waiting").length}
      </p>
    </section>
  </>
)}

{activeTab === "patients" && (
  <>
    <section className="welcome">
      <div>
        <h2>Manage your patients</h2>
        <p>Register patients and keep track of their visits.</p>
      </div>
    </section>

    <section className="form-panel">
      <h3>Register a new patient</h3>

      <form onSubmit={registerPatient}>
        <div className="form-grid">
          <label>
            Patient name
            <input
              type="text"
              placeholder="Enter full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>

          <label>
            Phone number
            <input
              type="tel"
              placeholder="Enter phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </label>

          <label className="full-width">
            Reason for visit
            <input
              type="text"
              placeholder="Why is the patient visiting?"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              required
            />
          </label>
        </div>

        <button className="primary-button" type="submit">
          Register Patient
        </button>
      </form>
    </section>

    <section className="queue-section">
      <h3>Registered Patients</h3>

      <table>
        <thead>
          <tr>
            <th>Patient</th>
            <th>Phone</th>
            <th>Reason</th>
            <th>Status</th>
            <th>Queue No.</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {patients.length === 0 ? (
            <tr>
              <td colSpan="6">No patients registered yet.</td>
            </tr>
          ) : (
            patients.map((patient) => (
              <tr key={patient.id}>
                <td>{patient.name}</td>
                <td>{patient.phone}</td>
                <td>{patient.reason}</td>
                <td>{patient.status}</td>
                <td>{patient.queueNumber}</td>
                <td>
                  {patient.status === "Waiting" && (
                    <button
                      type="button"
                      onClick={() => updatePatient(patient.id)}
                    >
                      Mark completed
                    </button>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </section>
  </>
)}

{activeTab === "queue" && (
  <section className="queue-section">
    <h2>Today's Patient Queue</h2>
    <p>Patients currently waiting to be attended to.</p>

    <table>
      <thead>
        <tr>
          <th>Patient</th>
          <th>Phone</th>
          <th>Reason</th>
          <th>Queue No.</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {patients.filter((patient) => patient.status === "Waiting").length === 0 ? (
          <tr>
            <td colSpan="6">No patients currently waiting.</td>
          </tr>
        ) : (
          patients
            .filter((patient) => patient.status === "Waiting")
            .map((patient) => (
              <tr key={patient.id}>
                <td>{patient.name}</td>
                <td>{patient.phone}</td>
                <td>{patient.reason}</td>
                <td>{patient.queueNumber}</td>
                <td>{patient.status}</td>
                <td>
                  <button
                    type="button"
                    onClick={() => updatePatient(patient.id)}
                  >
                    Mark completed
                  </button>
                </td>
              </tr>
            ))
        )}
      </tbody>
    </table>
  </section>
)}

</main>

    </div>
  );

}
export default App;
