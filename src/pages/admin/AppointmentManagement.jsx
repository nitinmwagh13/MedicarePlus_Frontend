// import { useEffect, useState } from "react";
// import API from "../../api/api";
// import DashboardLayout from "../../layout/DashboardLayout";

// export default function AppointmentManagement() {

//   const role = localStorage.getItem("role");

//   const [appointments, setAppointments] = useState([]);
//   const [search, setSearch] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);
//   const perPage = 5;

//   // ================= FETCH =================
//   const fetchAppointments = async () => {
//     const res = await API.get("/appointments");
//     setAppointments(res.data.data);
//   };

//   useEffect(() => {
//     fetchAppointments();
//   }, []);

//   // ================= SEARCH =================
//   const filtered = appointments.filter((a) =>
//     a.status?.toLowerCase().includes(search.toLowerCase())
//   );

//   // ================= PAGINATION =================
//   const last = currentPage * perPage;
//   const first = last - perPage;
//   const currentData = filtered.slice(first, last);
//   const totalPages = Math.ceil(filtered.length / perPage);

//   // ================= UPDATE STATUS =================
//   const updateStatus = async (id, status) => {
//     await API.put(`/appointments/${id}/status?status=${status}`);
//     fetchAppointments();
//   };

//   // ================= DELETE =================
//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete this appointment?")) return;
//     await API.delete(`/appointments/${id}`);
//     fetchAppointments();
//   };

//   return (
//     <DashboardLayout role={role}>
//       <div className="container-fluid">

//         {/* HEADER */}
//         <div className="card shadow-sm p-4 mb-4">
//           <div className="d-flex justify-content-between align-items-center">
//             <h3 className="fw-bold text-primary">Appointment Management</h3>
//           </div>

//           <input
//             type="text"
//             placeholder="Search by status..."
//             className="form-control mt-3"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />
//         </div>

//         {/* TABLE */}
//         <div className="card shadow-sm">
//           <div className="card-body table-responsive">

//             <table className="table table-hover align-middle">
//               <thead className="table-dark">
//                 <tr>
//                   <th>ID</th>
//                   <th>Patient</th>
//                   <th>Doctor</th>
//                   <th>Date</th>
//                   <th>Time</th>
//                   <th>Status</th>
//                   <th>Change</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {currentData.map((a) => (
//                   <tr key={a.appointmentId}>
//                     <td>{a.appointmentId}</td>
//                     <td>{a.patientName}</td>
//                     <td>{a.doctorName}</td>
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
//                         <option value="PENDING">Pending</option>
//                         <option value="COMPLETED">Completed</option>
//                         <option value="CANCELLED">Cancelled</option>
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

//                 {currentData.length === 0 && (
//                   <tr>
//                     <td colSpan="8" className="text-center text-muted">
//                       No appointments found
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>

//           </div>

//           {/* PAGINATION */}
//           <div className="card-footer d-flex justify-content-center">
//             <ul className="pagination mb-0">
//               {[...Array(totalPages)].map((_, i) => (
//                 <li
//                   key={i}
//                   className={`page-item ${
//                     currentPage === i + 1 ? "active" : ""
//                   }`}
//                 >
//                   <button
//                     className="page-link"
//                     onClick={() => setCurrentPage(i + 1)}
//                   >
//                     {i + 1}
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           </div>

//         </div>

//       </div>
//     </DashboardLayout>
//   );
// }
import { useEffect, useState } from "react";
import API from "../../api/api";
import DashboardLayout from "../../layout/DashboardLayout";

export default function AppointmentManagement() {

  const role = localStorage.getItem("role");
  const [appointments, setAppointments] = useState([]);

  const fetchAppointments = async () => {
    try {
      const res = await API.get("/appointments");
      setAppointments(res.data.data);
    } catch (error) {
      console.error("Error fetching appointments");
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const updateStatus = async (id, status) => {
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

  return (
    <DashboardLayout role={role}>
      <div className="container-fluid">

        <h3 className="mb-4">Appointment Management</h3>

        <div className="card shadow-sm">
          <div className="card-body table-responsive">

            <table className="table table-bordered table-hover">
              <thead className="table-dark">
                <tr>
                  <th>Appointment ID</th>
                  <th>Patient ID</th>
                  <th>Doctor ID</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                  <th>Change Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {appointments.map((a) => (
                  <tr key={a.appointmentId}>
                    <td>{a.appointmentId}</td>
                    <td>{a.patientId}</td>
                    <td>{a.doctorId}</td>
                    <td>{a.appointmentDate}</td>
                    <td>{a.appointmentTime}</td>

                    <td>
                      <span className={`badge ${
                        a.status === "PENDING"
                          ? "bg-warning text-dark"
                          : a.status === "COMPLETED"
                          ? "bg-success"
                          : "bg-danger"
                      }`}>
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
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(a.appointmentId)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}

                {appointments.length === 0 && (
                  <tr>
                    <td colSpan="8" className="text-center">
                      No Appointments Found
                    </td>
                  </tr>
                )}

              </tbody>
            </table>

          </div>
        </div>

      </div>
    </DashboardLayout>
  );
}