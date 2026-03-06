
// import { BrowserRouter, Routes, Route } from "react-router-dom";

// import Navbar from "./layout/Navbar";
// import ProtectedRoute from "./routes/ProtectedRoute";

// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import RoleDashboard from "./pages/RoleDashboard";

// /* SUPER ADMIN */
// import SuperAdminDashboard from "./pages/dashboards/SuperAdminDashboard";
// import SystemControl from "./pages/superadmin/SystemControl";
// import UserManagement from "./pages/superadmin/UserManagement";
// import CreateAdmin from "./pages/superadmin/CreateAdmin";

// /* ADMIN */
// import PatientManagement from "./pages/admin/PatientManagement";
// import DoctorManagement from "./pages/admin/DoctorManagement";
// import AppointmentManagement from "./pages/admin/AppointmentManagement";

// /* DOCTOR */
// import DoctorDashboard from "./pages/dashboards/DoctorDashboard";
// import DoctorPatientHistory from "./pages/doctor/DoctorPatientHistory";
// import DoctorPaymentStatus from "./pages/doctor/DoctorPaymentStatus";

// /* PATIENT */
// import PatientDashboard from "./pages/patient/PatientDashboard";
// import BookAppointment from "./pages/patient/BookAppointment";
// import MyRecords from "./pages/patient/MyRecords";
// import Billing from "./pages/patient/Billing";

// export default function App() {
//   return (
//     <BrowserRouter>
//       <Navbar />

//       <Routes>

//         <Route path="/" element={<Home />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/patient/feedback" element={<PatientFeedback />} />
// <Route path="/doctor/feedback" element={<DoctorFeedback />} />

//         {/* MAIN ROLE DASHBOARD */}
//         <Route
//           path="/dashboard"
//           element={
//             <ProtectedRoute roles={["ADMIN","SUPER_ADMIN","DOCTOR","PATIENT"]}>
//               <RoleDashboard />
//             </ProtectedRoute>
//           }
//         />

//         {/* ================= SUPER ADMIN ================= */}

//         <Route
//           path="/super-admin-dashboard"
//           element={
//             <ProtectedRoute roles={["SUPER_ADMIN"]}>
//               <SuperAdminDashboard />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/system-control"
//           element={
//             <ProtectedRoute roles={["SUPER_ADMIN"]}>
//               <SystemControl />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/user-management"
//           element={
//             <ProtectedRoute roles={["SUPER_ADMIN"]}>
//               <UserManagement />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/create-admin"
//           element={
//             <ProtectedRoute roles={["SUPER_ADMIN"]}>
//               <CreateAdmin />
//             </ProtectedRoute>
//           }
//         />

//         {/* ================= ADMIN ================= */}

//         <Route
//           path="/patients"
//           element={
//             <ProtectedRoute roles={["ADMIN"]}>
//               <PatientManagement />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/doctors"
//           element={
//             <ProtectedRoute roles={["ADMIN"]}>
//               <DoctorManagement />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/appointments"
//           element={
//             <ProtectedRoute roles={["ADMIN"]}>
//               <AppointmentManagement />
//             </ProtectedRoute>
//           }
//         />

//         {/* ================= DOCTOR ================= */}
        
//         <Route
//   path="/doctor/history"
//   element={
//     <ProtectedRoute roles={["DOCTOR"]}>
//       <DoctorPatientHistory />
//     </ProtectedRoute>
//   }
// />

// <Route
//   path="/doctor/payments"
//   element={
//     <ProtectedRoute roles={["DOCTOR"]}>
//       <DoctorPaymentStatus />
//     </ProtectedRoute>
//   }
// />
//         <Route
//           path="/doctor-dashboard"
//           element={
//             <ProtectedRoute roles={["DOCTOR"]}>
//               <DoctorDashboard />
//             </ProtectedRoute>
//           }
//         />

//         {/* ================= PATIENT ================= */}

//         <Route
//           path="/patient/dashboard"
//           element={
//             <ProtectedRoute roles={["PATIENT"]}>
//               <PatientDashboard />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/patient/book"
//           element={
//             <ProtectedRoute roles={["PATIENT"]}>
//               <BookAppointment />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/patient/records"
//           element={
//             <ProtectedRoute roles={["PATIENT"]}>
//               <MyRecords />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/patient/billing"
//           element={
//             <ProtectedRoute roles={["PATIENT"]}>
//               <Billing />
//             </ProtectedRoute>
//           }
//         />

//       </Routes>
//     </BrowserRouter>
//   );
// }
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./layout/Navbar";
import ProtectedRoute from "./routes/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import RoleDashboard from "./pages/RoleDashboard";
import OAuth2Redirect from "./pages/OAuth2Redirect";
/* SUPER ADMIN */
import SuperAdminDashboard from "./pages/dashboards/SuperAdminDashboard";
import SystemControl from "./pages/superadmin/SystemControl";
import UserManagement from "./pages/superadmin/UserManagement";
import CreateAdmin from "./pages/superadmin/CreateAdmin";

/* ADMIN */
import PatientManagement from "./pages/admin/PatientManagement";
import DoctorManagement from "./pages/admin/DoctorManagement";
import AppointmentManagement from "./pages/admin/AppointmentManagement";

/* DOCTOR */
import DoctorDashboard from "./pages/dashboards/DoctorDashboard";
import DoctorPatientHistory from "./pages/doctor/DoctorPatientHistory";
import DoctorPaymentStatus from "./pages/doctor/DoctorPaymentStatus";
import DoctorFeedback from "./pages/doctor/DoctorFeedback";

/* PATIENT */
import PatientDashboard from "./pages/patient/PatientDashboard";
import BookAppointment from "./pages/patient/BookAppointment";
import MyRecords from "./pages/patient/MyRecords";
import Billing from "./pages/patient/Billing";
import PatientFeedback from "./pages/patient/PatientFeedback";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>

        {/* PUBLIC ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* MAIN ROLE DASHBOARD */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute roles={["ADMIN","SUPER_ADMIN","DOCTOR","PATIENT"]}>
              <RoleDashboard />
            </ProtectedRoute>
          }
        />

        <Route path="/oauth2/redirect" element={<OAuth2Redirect />} />

        {/* ================= SUPER ADMIN ================= */}
        <Route
          path="/super-admin-dashboard"
          element={
            <ProtectedRoute roles={["SUPER_ADMIN"]}>
              <SuperAdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/system-control"
          element={
            <ProtectedRoute roles={["SUPER_ADMIN"]}>
              <SystemControl />
            </ProtectedRoute>
          }
        />

        <Route
          path="/user-management"
          element={
            <ProtectedRoute roles={["SUPER_ADMIN"]}>
              <UserManagement />
            </ProtectedRoute>
          }
        />

        <Route
          path="/create-admin"
          element={
            <ProtectedRoute roles={["SUPER_ADMIN"]}>
              <CreateAdmin />
            </ProtectedRoute>
          }
        />

        {/* ================= ADMIN ================= */}
        <Route
          path="/patients"
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <PatientManagement />
            </ProtectedRoute>
          }
        />

        <Route
          path="/doctors"
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <DoctorManagement />
            </ProtectedRoute>
          }
        />

        <Route
          path="/appointments"
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <AppointmentManagement />
            </ProtectedRoute>
          }
        />

        {/* ================= DOCTOR ================= */}
        <Route
          path="/doctor-dashboard"
          element={
            <ProtectedRoute roles={["DOCTOR"]}>
              <DoctorDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/doctor/history"
          element={
            <ProtectedRoute roles={["DOCTOR"]}>
              <DoctorPatientHistory />
            </ProtectedRoute>
          }
        />

        <Route
          path="/doctor/payments"
          element={
            <ProtectedRoute roles={["DOCTOR"]}>
              <DoctorPaymentStatus />
            </ProtectedRoute>
          }
        />

        <Route
          path="/doctor/feedback"
          element={
            <ProtectedRoute roles={["DOCTOR"]}>
              <DoctorFeedback />
            </ProtectedRoute>
          }
        />

        {/* ================= PATIENT ================= */}
        <Route
          path="/patient/dashboard"
          element={
            <ProtectedRoute roles={["PATIENT"]}>
              <PatientDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/patient/book"
          element={
            <ProtectedRoute roles={["PATIENT"]}>
              <BookAppointment />
            </ProtectedRoute>
          }
        />

        <Route
          path="/patient/records"
          element={
            <ProtectedRoute roles={["PATIENT"]}>
              <MyRecords />
            </ProtectedRoute>
          }
        />

        <Route
          path="/patient/billing"
          element={
            <ProtectedRoute roles={["PATIENT"]}>
              <Billing />
            </ProtectedRoute>
          }
        />

        <Route
          path="/patient/feedback"
          element={
            <ProtectedRoute roles={["PATIENT"]}>
              <PatientFeedback />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}