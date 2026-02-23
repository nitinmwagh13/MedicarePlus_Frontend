// import DashboardLayout from "../layout/DashboardLayout";
// import AdminDashboard from "./dashboards/AdminDashboard";
// import DoctorDashboard from "./dashboards/DoctorDashboard";
// import PatientDashboard from "./dashboards/PatientDashboard";
// import SuperAdminDashboard from "./dashboards/SuperAdminDashboard";

// export default function RoleDashboard() {

//   const role = localStorage.getItem("role");

//   const renderDashboard = () => {

//     switch (role) {
//       case "SUPER_ADMIN":
//         return <SuperAdminDashboard />;

//       case "ADMIN":
//         return <AdminDashboard />;

//       case "DOCTOR":
//         return <DoctorDashboard />;

//       case "PATIENT":
//         return <PatientDashboard />;

//       default:
//         return <h2>No Role Assigned</h2>;
//     }
//   };

//   return (
//     <DashboardLayout role={role}>
//       {renderDashboard()}
//     </DashboardLayout>
//   );
// }
import DashboardLayout from "../layout/DashboardLayout";

import AdminDashboard from "./dashboards/AdminDashboard";
import DoctorDashboard from "./dashboards/DoctorDashboard";
import SuperAdminDashboard from "./dashboards/SuperAdminDashboard";

/* ✅ IMPORTANT CHANGE */
import PatientDashboard from "./patient/PatientDashboard";

export default function RoleDashboard() {

  const role = localStorage.getItem("role");

  const renderDashboard = () => {
    switch (role) {

      case "SUPER_ADMIN":
        return <SuperAdminDashboard />;

      case "ADMIN":
        return <AdminDashboard />;

      case "DOCTOR":
        return <DoctorDashboard />;

      case "PATIENT":
        return <PatientDashboard />;

      default:
        return <h2>No Role Assigned</h2>;
    }
  };

  return (
    <DashboardLayout role={role}>
      {renderDashboard()}
    </DashboardLayout>
  );
}