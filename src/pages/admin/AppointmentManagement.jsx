
// import { useEffect, useState } from "react";
// import API from "../../api/api";
// import DashboardLayout from "../../layout/DashboardLayout";

// export default function AppointmentManagement() {

//   const role = localStorage.getItem("role");
//   const [appointments, setAppointments] = useState([]);

//   const fetchAppointments = async () => {
//     try {
//       const res = await API.get("/appointments");
//       setAppointments(res.data.data);
//     } catch (error) {
//       console.error("Error fetching appointments");
//     }
//   };

//   useEffect(() => {
//     fetchAppointments();
//   }, []);

//   const updateStatus = async (id, status) => {
//     try {
//       await API.put(`/appointments/${id}/status?status=${status}`);
//       fetchAppointments();
//     } catch (error) {
//       alert("Status update failed");
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete appointment?")) return;

//     try {
//       await API.delete(`/appointments/${id}`);
//       fetchAppointments();
//     } catch (error) {
//       alert("Delete failed");
//     }
//   };

//   return (
//     <DashboardLayout role={role}>
//       <div className="container-fluid">

//         <h3 className="mb-4">Appointment Management</h3>

//         <div className="card shadow-sm">
//           <div className="card-body table-responsive">

//             <table className="table table-bordered table-hover">
//               <thead className="table-dark">
//                 <tr>
//                   <th>Appointment ID</th>
//                   <th>Patient ID</th>
//                   <th>Doctor ID</th>
//                   <th>Date</th>
//                   <th>Time</th>
//                   <th>Status</th>
//                   <th>Change Status</th>
//                   <th>Action</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {appointments.map((a) => (
//                   <tr key={a.appointmentId}>
//                     <td>{a.appointmentId}</td>
//                     <td>{a.patientId}</td>
//                     <td>{a.doctorId}</td>
//                     <td>{a.appointmentDate}</td>
//                     <td>{a.appointmentTime}</td>

//                     <td>
//                       <span className={`badge ${
//                         a.status === "PENDING"
//                           ? "bg-warning text-dark"
//                           : a.status === "COMPLETED"
//                           ? "bg-success"
//                           : "bg-danger"
//                       }`}>
//                         {a.status}
//                       </span>
//                     </td>

//                     <td>
//                       <select
//                         className="form-select form-select-sm"
//                         value={a.status}
//                         onChange={(e) =>
//                           updateStatus(a.appointmentId, e.target.value)
//                         }
//                       >
//                         <option value="PENDING">PENDING</option>
//                         <option value="APPROVED">APPROVED</option>
//                         <option value="REJECTED">REJECTED</option>
//                         <option value="COMPLETED">COMPLETED</option>
//                         <option value="CANCELLED">CANCELLED</option>
//                       </select>
//                     </td>

//                     <td>
//                       <button
//                         className="btn btn-danger btn-sm"
//                         onClick={() => handleDelete(a.appointmentId)}
//                       >
//                         Delete
//                       </button>
//                     </td>
//                   </tr>
//                 ))}

//                 {appointments.length === 0 && (
//                   <tr>
//                     <td colSpan="8" className="text-center">
//                       No Appointments Found
//                     </td>
//                   </tr>
//                 )}

//               </tbody>
//             </table>

//           </div>
//         </div>

//       </div>
//     </DashboardLayout>
//   );
// }
import { useEffect, useState, useMemo } from "react";
import API from "../../api/api";
import DashboardLayout from "../../layout/DashboardLayout";

export default function AppointmentManagement() {

  const role = localStorage.getItem("role");

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("ALL");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const res = await API.get("/appointments");
      setAppointments(res.data.data);
    } catch (error) {
      console.error("Error fetching appointments");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    if (!window.confirm("Are you sure to change status?")) return;

    try {
      await API.put(`/appointments/${id}/status?status=${status}`);
      fetchAppointments();
    } catch (error) {
      alert("Status update failed");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete appointment?")) return;

    try {
      await API.delete(`/appointments/${id}`);
      fetchAppointments();
    } catch (error) {
      alert("Delete failed");
    }
  };

  // ===== FILTERED DATA =====
  const filteredAppointments = useMemo(() => {
    return appointments.filter((a) => {
      const matchesSearch =
        a.patientId.toString().includes(search) ||
        a.doctorId.toString().includes(search) ||
        a.appointmentId.toString().includes(search);

      const matchesStatus =
        filterStatus === "ALL" || a.status === filterStatus;

      return matchesSearch && matchesStatus;
    });
  }, [appointments, search, filterStatus]);

  // ===== PAGINATION =====
  const totalPages = Math.ceil(filteredAppointments.length / pageSize);
  const paginatedAppointments = filteredAppointments.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const statusBadge = (status) => {
    switch (status) {
      case "PENDING":
        return "badge bg-warning text-dark";
      case "APPROVED":
        return "badge bg-primary";
      case "COMPLETED":
        return "badge bg-success";
      case "REJECTED":
        return "badge bg-danger";
      case "CANCELLED":
        return "badge bg-secondary";
      default:
        return "badge bg-dark";
    }
  };

  return (
    <DashboardLayout role={role}>
      <div className="container-fluid px-4">

        {/* HEADER */}
        <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
          <h3 className="fw-bold">Appointment Management</h3>
          <button className="btn btn-outline-primary btn-sm" onClick={fetchAppointments}>
            🔄 Refresh
          </button>
        </div>

        {/* SEARCH + FILTER */}
        <div className="row g-3 mb-4">

          <div className="col-lg-4 col-md-6 col-12">
            <input
              type="text"
              className="form-control"
              placeholder="Search by ID, Patient, Doctor..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          <div className="col-lg-3 col-md-6 col-12">
            <select
              className="form-select"
              value={filterStatus}
              onChange={(e) => {
                setFilterStatus(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="ALL">All Status</option>
              <option value="PENDING">Pending</option>
              <option value="APPROVED">Approved</option>
              <option value="COMPLETED">Completed</option>
              <option value="REJECTED">Rejected</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>

        </div>

        {/* TABLE */}
        <div className="card shadow-sm border-0">
          <div className="card-body table-responsive">

            {loading ? (
              <div className="text-center p-5">
                <div className="spinner-border text-primary"></div>
              </div>
            ) : (
              <table className="table table-hover align-middle">

                <thead className="table-dark">
                  <tr>
                    <th>ID</th>
                    <th>Patient</th>
                    <th>Doctor</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Status</th>
                    <th>Change</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {paginatedAppointments.length === 0 ? (
                    <tr>
                      <td colSpan="8" className="text-center py-4 text-muted">
                        No Appointments Found
                      </td>
                    </tr>
                  ) : (
                    paginatedAppointments.map((a) => (
                      <tr key={a.appointmentId}>
                        <td>{a.appointmentId}</td>
                        <td>{a.patientId}</td>
                        <td>{a.doctorId}</td>
                        <td>{a.appointmentDate}</td>
                        <td>{a.appointmentTime}</td>

                        <td>
                          <span className={statusBadge(a.status)}>
                            {a.status}
                          </span>
                        </td>

                        <td>
                          <select
                            className="form-select form-select-sm"
                            value={a.status}
                            onChange={(e) =>
                              updateStatus(a.appointmentId, e.target.value)
                            }
                          >
                            <option value="PENDING">PENDING</option>
                            <option value="APPROVED">APPROVED</option>
                            <option value="REJECTED">REJECTED</option>
                            <option value="COMPLETED">COMPLETED</option>
                            <option value="CANCELLED">CANCELLED</option>
                          </select>
                        </td>

                        <td>
                          <button
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => handleDelete(a.appointmentId)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>

              </table>
            )}

          </div>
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
    </DashboardLayout>
  );
}