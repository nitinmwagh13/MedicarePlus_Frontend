

// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import API from "../../api/api";

// export default function AdminDashboard() {
//   const [stats, setStats] = useState(null);
//   const [appointments, setAppointments] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetchDashboard();
//   }, []);

//   const fetchDashboard = async () => {
//     try {
//       const statsRes = await API.get("/admin/dashboard");
//       const appointmentRes = await API.get("/appointments");

//       setStats(statsRes.data.data);
//       setAppointments(appointmentRes.data.data.slice(0, 5));
//     } catch (error) {
//       console.error("Dashboard Error:", error);
//     }
//   };

//   if (!stats) return <h4>Loading dashboard...</h4>;

//   return (
//     <div>
//       <h2 className="mb-4">Admin Dashboard</h2>

//       {/* STAT CARDS */}
//       <div className="row g-4">
//         <div className="col-md-4">
//           <div className="card bg-primary text-white p-4 text-center">
//             <h3>{stats.totalDoctors}</h3>
//             <p>Total Doctors</p>
//           </div>
//         </div>

//         <div className="col-md-4">
//           <div className="card bg-success text-white p-4 text-center">
//             <h3>{stats.totalPatients}</h3>
//             <p>Total Patients</p>
//           </div>
//         </div>

//         <div className="col-md-4">
//           <div className="card bg-warning text-dark p-4 text-center">
//             <h3>{stats.totalAppointments}</h3>
//             <p>Total Appointments</p>
//           </div>
//         </div>
//       </div>

//       {/* STATUS CARDS */}
//       <div className="row g-4 mt-3">
//         <div className="col-md-4">
//           <div className="card bg-info text-white p-3 text-center">
//             <h4>{stats.pendingAppointments}</h4>
//             <p>Pending</p>
//           </div>
//         </div>

//         <div className="col-md-4">
//           <div className="card bg-success text-white p-3 text-center">
//             <h4>{stats.completedAppointments}</h4>
//             <p>Completed</p>
//           </div>
//         </div>

//         <div className="col-md-4">
//           <div className="card bg-danger text-white p-3 text-center">
//             <h4>{stats.cancelledAppointments}</h4>
//             <p>Cancelled</p>
//           </div>
//         </div>
//       </div>

//       {/* QUICK ACTIONS */}
//       <div className="card mt-5 p-4">
//         <h5>Quick Actions</h5>
//         <div className="d-flex gap-3 mt-3">
//           <button className="btn btn-primary" onClick={() => navigate("/doctors")}>
//             Manage Doctors
//           </button>
//           <button className="btn btn-success" onClick={() => navigate("/patients")}>
//             Manage Patients
//           </button>
//           <button className="btn btn-warning" onClick={() => navigate("/appointments")}>
//             View Appointments
//           </button>
//         </div>
//       </div>

//       {/* RECENT APPOINTMENTS */}
//       <div className="card mt-5 p-4">
//         <h5>Recent Appointments</h5>

//         <table className="table table-striped mt-3">
//           <thead>
//             <tr>
//               <th>ID</th>
//               <th>Patient</th>
//               <th>Doctor</th>
//               <th>Status</th>
//             </tr>
//           </thead>
//           <tbody>
//             {appointments.map((a) => (
//               <tr key={a.appointmentId}>
//                 <td>{a.appointmentId}</td>
//                 <td>{a.patientName || a.patientId}</td>
//                 <td>{a.doctorName || a.doctorId}</td>
//                 <td>{a.status}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/api";

export default function AdminDashboard() {

  const [stats, setStats] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      setLoading(true);

      const statsRes = await API.get("/admin/dashboard");
      const appointmentRes = await API.get("/appointments");

      setStats(statsRes.data.data);
      setAppointments(appointmentRes.data.data);

    } catch (error) {
      console.error("Dashboard Error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center p-5">
        <div className="spinner-border text-primary"></div>
      </div>
    );
  }

  if (!stats) return null;

  // Pagination Logic
  const totalPages = Math.ceil(appointments.length / pageSize);
  const paginatedAppointments = appointments.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const statusBadge = (status) => {
    switch (status) {
      case "PENDING":
        return "badge bg-warning text-dark";
      case "COMPLETED":
        return "badge bg-success";
      case "CANCELLED":
        return "badge bg-danger";
      case "APPROVED":
        return "badge bg-primary";
      default:
        return "badge bg-secondary";
    }
  };

  return (
    <div className="container-fluid px-4">

      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
        <h2 className="fw-bold">Admin Dashboard</h2>
        <button className="btn btn-outline-primary btn-sm" onClick={fetchDashboard}>
          🔄 Refresh
        </button>
      </div>

      {/* ================= STAT CARDS ================= */}
      <div className="row g-4">

        <DashboardCard title="Doctors" value={stats.totalDoctors} color="primary" />
        <DashboardCard title="Patients" value={stats.totalPatients} color="success" />
        <DashboardCard title="Appointments" value={stats.totalAppointments} color="warning" />

      </div>

      {/* ================= STATUS CARDS ================= */}
      <div className="row g-4 mt-3">

        <DashboardCard title="Pending" value={stats.pendingAppointments} color="info" />
        <DashboardCard title="Completed" value={stats.completedAppointments} color="success" />
        <DashboardCard title="Cancelled" value={stats.cancelledAppointments} color="danger" />

      </div>

      {/* ================= QUICK ACTIONS ================= */}
      <div className="card shadow-sm mt-5 p-4 border-0">
        <h5 className="fw-bold mb-3">Quick Actions</h5>

        <div className="d-flex gap-3 flex-wrap">
          <button className="btn btn-primary" onClick={() => navigate("/doctors")}>
            Manage Doctors
          </button>
          <button className="btn btn-success" onClick={() => navigate("/patients")}>
            Manage Patients
          </button>
          <button className="btn btn-warning" onClick={() => navigate("/appointments")}>
            View Appointments
          </button>
        </div>
      </div>

      {/* ================= RECENT APPOINTMENTS ================= */}
      <div className="card shadow-sm mt-5 p-4 border-0">
        <h5 className="fw-bold mb-3">Recent Appointments</h5>

        <div className="table-responsive">
          <table className="table table-hover align-middle">

            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {paginatedAppointments.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center text-muted py-4">
                    No appointments found
                  </td>
                </tr>
              ) : (
                paginatedAppointments.map((a) => (
                  <tr key={a.appointmentId}>
                    <td>{a.appointmentId}</td>
                    <td>{a.patientName || a.patientId}</td>
                    <td>{a.doctorName || a.doctorId}</td>
                    <td>
                      <span className={statusBadge(a.status)}>
                        {a.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>

          </table>
        </div>

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div className="d-flex justify-content-center mt-4">
            <nav>
              <ul className="pagination pagination-sm">

                <li className={`page-item ${currentPage === 1 && "disabled"}`}>
                  <button
                    className="page-link"
                    onClick={() => setCurrentPage(currentPage - 1)}
                  >
                    Prev
                  </button>
                </li>

                {[...Array(totalPages)].map((_, index) => (
                  <li
                    key={index}
                    className={`page-item ${currentPage === index + 1 && "active"}`}
                  >
                    <button
                      className="page-link"
                      onClick={() => setCurrentPage(index + 1)}
                    >
                      {index + 1}
                    </button>
                  </li>
                ))}

                <li className={`page-item ${currentPage === totalPages && "disabled"}`}>
                  <button
                    className="page-link"
                    onClick={() => setCurrentPage(currentPage + 1)}
                  >
                    Next
                  </button>
                </li>

              </ul>
            </nav>
          </div>
        )}

      </div>

    </div>
  );
}

/* ================= CARD COMPONENT ================= */
function DashboardCard({ title, value, color }) {
  return (
    <div className="col-xl col-lg-6 col-md-6 col-12">
      <div className={`card bg-${color} text-white shadow-sm border-0`}>
        <div className="card-body text-center py-4">
          <h3 className="fw-bold">{value}</h3>
          <p className="mb-0">{title}</p>
        </div>
      </div>
    </div>
  );
}