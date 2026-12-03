# ClinicFlow 

### A Clinic Management System

ClinicFlow is a web-based clinic management system designed to simplify patient registration, appointment management, and reception operations.

The project aims to improve how clinics organize patient information and manage daily activities through a simple and accessible interface.

## Features

### Reception Dashboard
- Staff login using Firebase Authentication.
- Dashboard overview.
- Patient registration and management.
- Patient queue management.
- Updating patient statuses.

### Patient Portal
- A separate portal for patients.
- Patient registration.
- Appointment-related functionality.

## Technologies Used

- **React.js** – Frontend development.
- **JavaScript** – Application functionality.
- **CSS** – Styling and layout.
- **Firebase Authentication** – User authentication.
- **Cloud Firestore** – Database and data storage.
- **GitHub** – Version control.
- **Vercel** – Deployment.

## Getting Started

To run the project locally:

### 1. Clone the repository

```bash
git clone https://github.com/wacu-ak/clinicflow.git
```

### 2. Navigate into the project

```bash
cd clinicflow
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL provided in your terminal.

## Project Structure

```text
clinicflow/
├── public/
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── PatientPortal.jsx
│   ├── AppointmentManager.jsx
│   └── firebase.js
├── package.json
├── package-lock.json
└── README.md
```


## Current Development Status

ClinicFlow is a student development project and is still a work in progress.

Some features are implemented, while others require further development and testing. In particular, patient-side appointment functionality and certain Firebase database operations have known limitations.

## Future Improvements

- Complete patient appointment booking.
- Implement patient appointment history.
- Improve database permissions and security.
- Improve validation and error handling.
- Complete testing of all application features.


