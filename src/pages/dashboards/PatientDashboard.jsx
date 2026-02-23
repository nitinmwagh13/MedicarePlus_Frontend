// // import { useEffect, useState } from "react";
// // import API from "../../api/api";

// // export default function PatientDashboard() {

// //   const [patientId, setPatientId] = useState(null);
// //   const [appointments, setAppointments] = useState([]);
// //   const [doctors, setDoctors] = useState([]);

// //   const [form, setForm] = useState({
// //     doctorId: "",
// //     appointmentDate: "",
// //     appointmentTime: "",
// //     reason: ""
// //   });

// //   const userId = localStorage.getItem("userId");

// //   // ================= FETCH PATIENT ID =================
// //   const fetchPatient = async () => {
// //     const res = await API.get(`/patients/user/${userId}`);
// //     setPatientId(res.data.data.patientId);
// //   };

// //   // ================= FETCH DOCTORS =================
// //   const fetchDoctors = async () => {
// //     const res = await API.get("/doctors");
// //     setDoctors(res.data.data);
// //   };

// //   // ================= FETCH APPOINTMENTS =================
// //   // const fetchAppointments = async () => {
// //   //   const res = await API.get("/appointments");
// //   //   const myAppointments = res.data.data.filter(
// //   //     (a) => a.patientId === patientId
// //   //   );
// //   //   setAppointments(myAppointments);
// //   // };
// //   const fetchAppointments = async () => {
// //   const res = await API.get(`/appointments/patient/${patientId}`);
// //   setAppointments(res.data.data);
// // };

// //   // ================= BOOK APPOINTMENT =================
// //   const bookAppointment = async (e) => {
// //     e.preventDefault();

// //     await API.post(`/appointments/${patientId}`, form);

// //     alert("Appointment requested!");
// //     fetchAppointments();

// //     setForm({
// //       doctorId: "",
// //       appointmentDate: "",
// //       appointmentTime: "",
// //       reason: ""
// //     });
// //   };

// //   useEffect(() => {
// //     fetchPatient();
// //     fetchDoctors();
// //   }, []);

// //   useEffect(() => {
// //     if (patientId) {
// //       fetchAppointments();
// //     }
// //   }, [patientId]);

// //   return (
// //     <div style={{ padding: "20px" }}>

// //       <h2>📅 Book Appointment</h2>

// //       <form
// //         onSubmit={bookAppointment}
// //         style={{
// //           background: "#f4f4f4",
// //           padding: "20px",
// //           borderRadius: "10px",
// //           marginBottom: "40px"
// //         }}
// //       >

// //         <select
// //           required
// //           value={form.doctorId}
// //           onChange={(e) =>
// //             setForm({ ...form, doctorId: e.target.value })
// //           }
// //         >
// //           <option value="">Select Doctor</option>
// //           {doctors.map((doc) => (
// //             <option key={doc.doctorId} value={doc.doctorId}>
// //               {doc.fullName} - {doc.specialization}
// //             </option>
// //           ))}
// //         </select>

// //         <br /><br />

// //         <input
// //           type="date"
// //           required
// //           value={form.appointmentDate}
// //           onChange={(e) =>
// //             setForm({ ...form, appointmentDate: e.target.value })
// //           }
// //         />

// //         <br /><br />

// //         <input
// //           type="time"
// //           required
// //           value={form.appointmentTime}
// //           onChange={(e) =>
// //             setForm({ ...form, appointmentTime: e.target.value })
// //           }
// //         />

// //         <br /><br />

// //         <input
// //           type="text"
// //           placeholder="Reason"
// //           value={form.reason}
// //           onChange={(e) =>
// //             setForm({ ...form, reason: e.target.value })
// //           }
// //         />

// //         <br /><br />

// //         <button>Book Appointment</button>

// //       </form>

// //       {/* ================= APPOINTMENT LIST ================= */}

// //       <h2>📋 My Appointments</h2>

// //       <table
// //         border="1"
// //         cellPadding="10"
// //         style={{ width: "100%", textAlign: "center" }}
// //       >
// //         <thead>
// //           <tr>
// //             <th>Date</th>
// //             <th>Time</th>
// //             <th>Doctor</th>
// //             <th>Status</th>
// //           </tr>
// //         </thead>
// //         <tbody>
// //           {appointments.map((apt) => (
// //             <tr key={apt.appointmentId}>
// //               <td>{apt.appointmentDate}</td>
// //               <td>{apt.appointmentTime}</td>
// //               <td>{apt.doctorId}</td>
// //               <td>
// //                 <StatusBadge status={apt.status} />
// //               </td>
// //             </tr>
// //           ))}
// //         </tbody>
// //       </table>

// //     </div>
// //   );
// // }


// // // ================= STATUS BADGE =================
// // function StatusBadge({ status }) {

// //   const colors = {
// //     PENDING: "orange",
// //     APPROVED: "green",
// //     REJECTED: "red",
// //     COMPLETED: "blue",
// //     CANCELLED: "gray"
// //   };

// //   return (
// //     <span
// //       style={{
// //         background: colors[status],
// //         color: "white",
// //         padding: "5px 10px",
// //         borderRadius: "20px"
// //       }}
// //     >
// //       {status}
// //     </span>
// //   );
// // }
// import { useEffect, useState } from "react";
// import API from "../../api/api";
// import DashboardLayout from "../../layout/DashboardLayout";

// export default function PatientDashboard() {

//   const role = localStorage.getItem("role");
//   const userId = localStorage.getItem("userId");

//   const [patientId, setPatientId] = useState(null);
//   const [appointments, setAppointments] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // ================= FETCH PATIENT =================
//   const fetchPatient = async () => {
//     const res = await API.get(`/patients/user/${userId}`);
//     setPatientId(res.data.data.patientId);
//   };

//   // ================= FETCH APPOINTMENTS =================
//   const fetchAppointments = async (id) => {
//     try {
//       const res = await API.get(`/appointments/patient/${id}`);
//       setAppointments(res.data.data);
//     } catch (err) {
//       console.error("Appointment fetch error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchPatient();
//   }, []);

//   useEffect(() => {
//     if (patientId) fetchAppointments(patientId);
//   }, [patientId]);

//   // ================= COUNTS =================
//   const total = appointments.length;
//   const pending = appointments.filter(a => a.status === "PENDING").length;
//   const approved = appointments.filter(a => a.status === "APPROVED").length;
//   const completed = appointments.filter(a => a.status === "COMPLETED").length;

//   const recentAppointments = appointments.slice(0, 5);

//   return (
//     <DashboardLayout role={role}>

//       <div className="container">

//         <h3 className="mb-4">📊 Patient Dashboard</h3>

//         {/* ================= SUMMARY CARDS ================= */}
//         <div className="row mb-4">

//           <div className="col-md-3">
//             <div className="card shadow-sm border-0 text-center">
//               <div className="card-body">
//                 <h5>Total</h5>
//                 <h2>{total}</h2>
//               </div>
//             </div>
//           </div>

//           <div className="col-md-3">
//             <div className="card shadow-sm border-0 text-center bg-warning text-dark">
//               <div className="card-body">
//                 <h5>Pending</h5>
//                 <h2>{pending}</h2>
//               </div>
//             </div>
//           </div>

//           <div className="col-md-3">
//             <div className="card shadow-sm border-0 text-center bg-success text-white">
//               <div className="card-body">
//                 <h5>Approved</h5>
//                 <h2>{approved}</h2>
//               </div>
//             </div>
//           </div>

//           <div className="col-md-3">
//             <div className="card shadow-sm border-0 text-center bg-primary text-white">
//               <div className="card-body">
//                 <h5>Completed</h5>
//                 <h2>{completed}</h2>
//               </div>
//             </div>
//           </div>

//         </div>

//         {/* ================= RECENT APPOINTMENTS ================= */}
//         <div className="card shadow-sm border-0">

//           <div className="card-header bg-dark text-white">
//             <h5 className="mb-0">Recent Appointments</h5>
//           </div>

//           <div className="card-body">

//             {loading ? (
//               <div className="text-center py-4">
//                 <div className="spinner-border text-primary" />
//               </div>
//             ) : recentAppointments.length === 0 ? (
//               <div className="text-center text-muted py-4">
//                 No appointments found.
//               </div>
//             ) : (
//               <div className="table-responsive">
//                 <table className="table table-hover">
//                   <thead className="table-light">
//                     <tr>
//                       <th>Date</th>
//                       <th>Time</th>
//                       <th>Doctor</th>
//                       <th>Status</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {recentAppointments.map((a) => (
//                       <tr key={a.appointmentId}>
//                         <td>{a.appointmentDate}</td>
//                         <td>{a.appointmentTime}</td>
//                         <td>{a.doctorId}</td>
//                         <td>
//                           <span className={`badge ${
//                             a.status === "PENDING"
//                               ? "bg-warning text-dark"
//                               : a.status === "APPROVED"
//                               ? "bg-success"
//                               : a.status === "COMPLETED"
//                               ? "bg-primary"
//                               : "bg-danger"
//                           }`}>
//                             {a.status}
//                           </span>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             )}

//           </div>
//         </div>

//       </div>

//     </DashboardLayout>
//   );
// }