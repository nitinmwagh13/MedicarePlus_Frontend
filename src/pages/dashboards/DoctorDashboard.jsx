// // import { useEffect, useState } from "react";
// // import API from "../../api/api";
// // import { addNotification } from "../../utils/notificationService";
// // export default function DoctorDashboard() {

// //   const [appointments, setAppointments] = useState([]);
// //   const [doctorId, setDoctorId] = useState(null);

// //   const fullName = localStorage.getItem("fullName");
// //   const userId = localStorage.getItem("userId");

// //   // ================= FETCH DOCTOR ID =================
// //   const fetchDoctor = async () => {
// //     try {
// //       const res = await API.get(`/doctors`);
// //       const doctor = res.data.data.find(d => d.userId == userId);

// //       if (doctor) {
// //         setDoctorId(doctor.doctorId);
// //       }
// //     } catch (err) {
// //       console.error("Error fetching doctor:", err);
// //     }
// //   };

// //   // ================= FETCH APPOINTMENTS =================
// //   const fetchAppointments = async (id) => {
// //     try {
// //       const res = await API.get(`/appointments/doctor/${id}`);
// //       setAppointments(res.data.data);
// //     } catch (err) {
// //       console.error("Error loading appointments:", err);
// //       setAppointments([]);
// //     }
// //   };

// //   // ================= UPDATE STATUS =================
// //   const updateStatus = async (appointmentId, status) => {
// //     try {
// //       await API.put(
// //         `/appointments/${appointmentId}/status?status=${status}`
// //       );
// //       fetchAppointments(doctorId);
// //     } catch (err) {
// //       console.error("Error updating status:", err);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchDoctor();
// //   }, []);

// //   useEffect(() => {
// //     if (doctorId) {
// //       fetchAppointments(doctorId);
// //     }
// //   }, [doctorId]);

// //   // ================= STATS =================
// //   const today = new Date().toISOString().split("T")[0];

// //   const todayCount = appointments.filter(
// //     a => a.appointmentDate === today
// //   ).length;

// //   const completedCount = appointments.filter(
// //     a => a.status === "COMPLETED"
// //   ).length;

// //   const pendingCount = appointments.filter(
// //     a => a.status === "PENDING"
// //   ).length;

// //   const statusBadge = (status) => {
// //     switch (status) {
// //       case "APPROVED":
// //         return "badge bg-primary";
// //       case "COMPLETED":
// //         return "badge bg-success";
// //       case "PENDING":
// //         return "badge bg-warning text-dark";
// //       case "REJECTED":
// //         return "badge bg-danger";
// //       case "CANCELLED":
// //         return "badge bg-secondary";
// //       default:
// //         return "badge bg-dark";
// //     }
// //   };

// //   if (status === "APPROVED") {
// //   addNotification(
// //     appt.patientUserId,
// //     "Your appointment has been APPROVED by doctor.",
// //     "APPOINTMENT"
// //   );
// // }

// // if (status === "APPROVED") {
// //   addNotification(
// //     appt.patientUserId,
// //     "Your appointment has been APPROVED by doctor.",
// //     "APPOINTMENT"
// //   );
// // }

// //   return (
// //     <div>

// //       <h2 className="mb-4">Welcome Dr. {fullName}</h2>

// //       {/* ================= STATS ================= */}
// //       <div className="row g-4 mb-4">

// //         <div className="col-md-4">
// //           <div className="card p-3 bg-primary text-white">
// //             <h4>{todayCount}</h4>
// //             <p>Today's Appointments</p>
// //           </div>
// //         </div>

// //         <div className="col-md-4">
// //           <div className="card p-3 bg-success text-white">
// //             <h4>{completedCount}</h4>
// //             <p>Completed</p>
// //           </div>
// //         </div>

// //         <div className="col-md-4">
// //           <div className="card p-3 bg-warning text-dark">
// //             <h4>{pendingCount}</h4>
// //             <p>Pending</p>
// //           </div>
// //         </div>

// //       </div>

// //       {/* ================= TABLE ================= */}
// //       <div className="card p-4 shadow-sm">
// //         <h5 className="mb-3">My Appointments</h5>

// //         <div className="table-responsive">
// //           <table className="table table-hover align-middle">
// //             <thead className="table-light">
// //               <tr>
// //                 <th>#</th>
// //                 <th>Patient ID</th>
// //                 <th>Date</th>
// //                 <th>Time</th>
// //                 <th>Status</th>
// //                 <th>Action</th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {appointments.length === 0 ? (
// //                 <tr>
// //                   <td colSpan="6" className="text-center">
// //                     No appointments found
// //                   </td>
// //                 </tr>
// //               ) : (
// //                 appointments.map((appt, index) => (
// //                   <tr key={appt.appointmentId}>
// //                     <td>{index + 1}</td>
// //                     <td>{appt.patientId}</td>
// //                     <td>{appt.appointmentDate}</td>
// //                     <td>{appt.appointmentTime}</td>
// //                     <td>
// //                       <span className={statusBadge(appt.status)}>
// //                         {appt.status}
// //                       </span>
// //                     </td>
// //                     <td>

// //                       {appt.status === "PENDING" && (
// //                         <>
// //                           <button
// //                             className="btn btn-success btn-sm me-2"
// //                             onClick={() =>
// //                               updateStatus(appt.appointmentId, "APPROVED")
// //                             }
// //                           >
// //                             Approve
// //                           </button>

// //                           <button
// //                             className="btn btn-danger btn-sm"
// //                             onClick={() =>
// //                               updateStatus(appt.appointmentId, "REJECTED")
// //                             }
// //                           >
// //                             Reject
// //                           </button>
// //                         </>
// //                       )}

// //                       {appt.status === "APPROVED" && (
// //                         <button
// //                           className="btn btn-primary btn-sm"
// //                           onClick={() =>
// //                             updateStatus(appt.appointmentId, "COMPLETED")
// //                           }
// //                         >
// //                           Mark Completed
// //                         </button>
// //                       )}

// //                     </td>
// //                   </tr>
// //                 ))
// //               )}
// //             </tbody>
// //           </table>
// //         </div>
// //       </div>

// //     </div>
// //   );
// // }

// import { useEffect, useState } from "react";
// import API from "../../api/api";
// import { addNotification } from "../../utils/notificationService";

// export default function DoctorDashboard() {
//   const [appointments, setAppointments] = useState([]);
//   const [doctorId, setDoctorId] = useState(null);
//   const [doctorInfo, setDoctorInfo] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [actionLoading, setActionLoading] = useState(false);
//   const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
//   const [notification, setNotification] = useState({ show: false, type: '', message: '' });

//   const fullName = localStorage.getItem("fullName") || "Doctor";
//   const userId = localStorage.getItem("userId");
//   const token = localStorage.getItem("token");

//   // ================= NOTIFICATION =================
//   const showNotification = (type, message) => {
//     setNotification({ show: true, type, message });
//     setTimeout(() => {
//       setNotification({ show: false, type: '', message: '' });
//     }, 3000);
//   };

//   // ================= FETCH DOCTOR ID AND INFO =================
//   const fetchDoctor = async () => {
//     try {
//       setLoading(true);
//       const res = await API.get("/doctors", {
//         headers: { Authorization: `Bearer ${token}` }
//       });
//       const doctorsData = res.data.data || res.data || [];
//       const doctor = doctorsData.find(d => d.userId == userId);

//       if (doctor) {
//         setDoctorId(doctor.doctorId);
//         setDoctorInfo(doctor);
//       } else {
//         showNotification('warning', 'Doctor profile not found');
//       }
//     } catch (err) {
//       console.error("Error fetching doctor:", err);
//       showNotification('danger', 'Failed to load doctor profile');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ================= FETCH APPOINTMENTS =================
//   const fetchAppointments = async (id) => {
//     try {
//       const res = await API.get(`/appointments/doctor/${id}`, {
//         headers: { Authorization: `Bearer ${token}` }
//       });
//       const appointmentsData = res.data.data || res.data || [];
//       setAppointments(appointmentsData);
//     } catch (err) {
//       console.error("Error loading appointments:", err);
//       setAppointments([]);
//       showNotification('danger', 'Failed to load appointments');
//     }
//   };

//   // ================= UPDATE STATUS =================
//   const updateStatus = async (appointmentId, status, patientUserId) => {
//     try {
//       setActionLoading(true);
//       await API.put(
//         `/appointments/${appointmentId}/status?status=${status}`,
//         {},
//         { headers: { Authorization: `Bearer ${token}` } }
//       );

//       // Send notification to patient
//       if (status === "APPROVED" || status === "REJECTED" || status === "COMPLETED") {
//         addNotification(
//           patientUserId,
//           `Your appointment has been ${status} by Dr. ${fullName}.`,
//           "APPOINTMENT"
//         );
//       }

//       showNotification('success', `Appointment ${status} successfully`);
//       fetchAppointments(doctorId);
//     } catch (err) {
//       console.error("Error updating status:", err);
//       showNotification('danger', 'Failed to update appointment status');
//     } finally {
//       setActionLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchDoctor();
//   }, []);

//   useEffect(() => {
//     if (doctorId) {
//       fetchAppointments(doctorId);
//     }
//   }, [doctorId]);

//   // ================= STATS =================
//   const today = new Date().toISOString().split("T")[0];
  
//   const todayAppointments = appointments.filter(a => a.appointmentDate === today);
//   const todayCount = todayAppointments.length;
  
//   const completedCount = appointments.filter(a => a.status === "COMPLETED").length;
//   const pendingCount = appointments.filter(a => a.status === "PENDING").length;
//   const approvedCount = appointments.filter(a => a.status === "APPROVED").length;
//   const totalPatients = new Set(appointments.map(a => a.patientId)).size;

//   // Filter appointments by selected date
//   const filteredAppointments = selectedDate 
//     ? appointments.filter(a => a.appointmentDate === selectedDate)
//     : appointments;

//   // Sort appointments by time
//   const sortedAppointments = [...filteredAppointments].sort((a, b) => {
//     const timeA = a.appointmentTime || "00:00";
//     const timeB = b.appointmentTime || "00:00";
//     return timeA.localeCompare(timeB);
//   });

//   // ================= STATUS BADGE =================
//   const statusBadge = (status) => {
//     const badges = {
//       APPROVED: { bg: "primary", icon: "check-circle", text: "Approved" },
//       COMPLETED: { bg: "success", icon: "check-all", text: "Completed" },
//       PENDING: { bg: "warning", icon: "clock", text: "Pending" },
//       REJECTED: { bg: "danger", icon: "x-circle", text: "Rejected" },
//       CANCELLED: { bg: "secondary", icon: "slash-circle", text: "Cancelled" }
//     };
//     const badge = badges[status] || { bg: "dark", icon: "question", text: status };
    
//     return `badge bg-${badge.bg} bg-opacity-10 text-${badge.bg} px-3 py-2 rounded-pill`;
//   };

//   // ================= GET PATIENT NAME =================
//   const getPatientName = (patientId) => {
//     // This would ideally come from a patients API
//     // For now, return placeholder
//     return `Patient #${patientId}`;
//   };

//   // Loading state
//   if (loading) {
//     return (
//       <div className="container-fluid px-4 py-5">
//         <div className="text-center">
//           <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }} role="status">
//             <span className="visually-hidden">Loading...</span>
//           </div>
//           <p className="mt-3 text-muted">Loading your dashboard...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="container-fluid px-4 py-4">

//       {/* Notification Toast */}
//       {notification.show && (
//         <div className={`alert alert-${notification.type} alert-dismissible fade show position-fixed top-0 end-0 m-3`} 
//              style={{ zIndex: 9999, minWidth: '300px', boxShadow: '0 5px 20px rgba(0,0,0,0.15)' }}>
//           <i className={`bi bi-${notification.type === 'success' ? 'check-circle' : 'exclamation-triangle'} me-2`}></i>
//           {notification.message}
//           <button type="button" className="btn-close" onClick={() => setNotification({ show: false })}></button>
//         </div>
//       )}

//       {/* Welcome Header with Doctor Info */}
//       <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
//         <div>
//           <h2 className="fw-bold mb-1" style={{ 
//             background: 'linear-gradient(135deg, #0d6efd, #0dcaf0)',
//             WebkitBackgroundClip: 'text',
//             WebkitTextFillColor: 'transparent',
//             fontSize: '2.2rem'
//           }}>
//             <i className="bi bi-person-badge-fill me-2"></i>
//             Welcome, Dr. {fullName}
//           </h2>
//           <p className="text-muted mb-0">
//             <i className="bi bi-calendar-check me-2"></i>
//             {new Date().toLocaleDateString('en-US', { 
//               weekday: 'long', 
//               year: 'numeric', 
//               month: 'long', 
//               day: 'numeric' 
//             })}
//           </p>
//         </div>
        
//         <div className="d-flex gap-2">
//           <button 
//             className="btn btn-outline-primary rounded-pill px-4"
//             onClick={() => {
//               fetchDoctor();
//               if (doctorId) fetchAppointments(doctorId);
//             }}
//           >
//             <i className="bi bi-arrow-repeat me-2"></i>
//             Refresh
//           </button>
//         </div>
//       </div>

//       {/* Doctor Profile Card */}
//       {doctorInfo && (
//         <div className="alert alert-info border-0 mb-4 d-flex align-items-center" 
//              style={{ borderRadius: '20px', background: 'linear-gradient(135deg, #e1f5fe, #b3e5fc)' }}>
//           <div className="bg-primary bg-opacity-10 rounded-circle p-3 me-3">
//             <i className="bi bi-person-badge text-primary fs-3"></i>
//           </div>
//           <div className="flex-grow-1">
//             <strong>Dr. {doctorInfo.fullName}</strong>
//             <span className="mx-2">•</span>
//             <span className="badge bg-primary rounded-pill px-3">{doctorInfo.specialization || "General Physician"}</span>
//             <span className="mx-2">•</span>
//             <span><i className="bi bi-telephone me-1"></i>{doctorInfo.phone || "Contact not available"}</span>
//           </div>
//           <span className="badge bg-success rounded-pill px-3 py-2">
//             <i className="bi bi-check-circle me-1"></i>
//             Active
//           </span>
//         </div>
//       )}

//       {/* Statistics Cards */}
//       <div className="row g-4 mb-4">
//         <div className="col-xl-3 col-md-6">
//           <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '20px', background: 'linear-gradient(135deg, #667eea, #764ba2)' }}>
//             <div className="card-body p-4">
//               <div className="d-flex justify-content-between align-items-center">
//                 <div>
//                   <p className="text-white opacity-75 mb-1">Today's Appointments</p>
//                   <h2 className="text-white fw-bold mb-0">{todayCount}</h2>
//                   <small className="text-white opacity-75">
//                     <i className="bi bi-calendar-day me-1"></i>
//                     {selectedDate === today ? 'Today' : 'Selected date'}
//                   </small>
//                 </div>
//                 <div className="bg-white bg-opacity-25 p-3 rounded-3">
//                   <i className="bi bi-calendar-check text-white fs-1"></i>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="col-xl-3 col-md-6">
//           <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '20px', background: 'linear-gradient(135deg, #11998e, #38ef7d)' }}>
//             <div className="card-body p-4">
//               <div className="d-flex justify-content-between align-items-center">
//                 <div>
//                   <p className="text-white opacity-75 mb-1">Completed</p>
//                   <h2 className="text-white fw-bold mb-0">{completedCount}</h2>
//                   <small className="text-white opacity-75">
//                     <i className="bi bi-arrow-up me-1"></i>
//                     +{completedCount} total
//                   </small>
//                 </div>
//                 <div className="bg-white bg-opacity-25 p-3 rounded-3">
//                   <i className="bi bi-check-all text-white fs-1"></i>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="col-xl-3 col-md-6">
//           <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '20px', background: 'linear-gradient(135deg, #f093fb, #f5576c)' }}>
//             <div className="card-body p-4">
//               <div className="d-flex justify-content-between align-items-center">
//                 <div>
//                   <p className="text-white opacity-75 mb-1">Pending Approval</p>
//                   <h2 className="text-white fw-bold mb-0">{pendingCount}</h2>
//                   <small className="text-white opacity-75">
//                     <i className="bi bi-clock me-1"></i>
//                     Awaiting response
//                   </small>
//                 </div>
//                 <div className="bg-white bg-opacity-25 p-3 rounded-3">
//                   <i className="bi bi-clock-history text-white fs-1"></i>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="col-xl-3 col-md-6">
//           <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '20px', background: 'linear-gradient(135deg, #4facfe, #00f2fe)' }}>
//             <div className="card-body p-4">
//               <div className="d-flex justify-content-between align-items-center">
//                 <div>
//                   <p className="text-white opacity-75 mb-1">Total Patients</p>
//                   <h2 className="text-white fw-bold mb-0">{totalPatients}</h2>
//                   <small className="text-white opacity-75">
//                     <i className="bi bi-people me-1"></i>
//                     Unique patients
//                   </small>
//                 </div>
//                 <div className="bg-white bg-opacity-25 p-3 rounded-3">
//                   <i className="bi bi-people text-white fs-1"></i>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Summary Cards */}
//       <div className="row g-3 mb-4">
//         <div className="col-md-3">
//           <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
//             <div className="card-body p-3">
//               <div className="d-flex align-items-center">
//                 <div className="bg-primary bg-opacity-10 p-2 rounded-3 me-2">
//                   <i className="bi bi-calendar-check text-primary"></i>
//                 </div>
//                 <div>
//                   <small className="text-muted d-block">Approved</small>
//                   <span className="fw-bold">{approvedCount}</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
        
//         <div className="col-md-3">
//           <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
//             <div className="card-body p-3">
//               <div className="d-flex align-items-center">
//                 <div className="bg-warning bg-opacity-10 p-2 rounded-3 me-2">
//                   <i className="bi bi-clock text-warning"></i>
//                 </div>
//                 <div>
//                   <small className="text-muted d-block">Pending</small>
//                   <span className="fw-bold">{pendingCount}</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
        
//         <div className="col-md-3">
//           <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
//             <div className="card-body p-3">
//               <div className="d-flex align-items-center">
//                 <div className="bg-danger bg-opacity-10 p-2 rounded-3 me-2">
//                   <i className="bi bi-x-circle text-danger"></i>
//                 </div>
//                 <div>
//                   <small className="text-muted d-block">Rejected/Cancelled</small>
//                   <span className="fw-bold">
//                     {appointments.filter(a => a.status === "REJECTED" || a.status === "CANCELLED").length}
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
        
//         <div className="col-md-3">
//           <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
//             <div className="card-body p-3">
//               <div className="d-flex align-items-center">
//                 <div className="bg-success bg-opacity-10 p-2 rounded-3 me-2">
//                   <i className="bi bi-check-circle text-success"></i>
//                 </div>
//                 <div>
//                   <small className="text-muted d-block">Completion Rate</small>
//                   <span className="fw-bold">
//                     {appointments.length > 0 
//                       ? Math.round((completedCount / appointments.length) * 100) 
//                       : 0}%
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Date Filter and Appointments Header */}
//       <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-3">
//         <h5 className="fw-bold mb-0">
//           <i className="bi bi-calendar-week me-2 text-primary"></i>
//           My Appointments Schedule
//         </h5>
        
//         <div className="d-flex gap-2">
//           <div className="input-group" style={{ width: '200px' }}>
//             <span className="input-group-text bg-light border-0">
//               <i className="bi bi-calendar"></i>
//             </span>
//             <input
//               type="date"
//               className="form-control bg-light border-0"
//               value={selectedDate}
//               onChange={(e) => setSelectedDate(e.target.value)}
//               style={{ borderRadius: '12px' }}
//             />
//           </div>
          
//           <button 
//             className="btn btn-outline-secondary btn-sm rounded-pill px-3"
//             onClick={() => setSelectedDate(today)}
//           >
//             Today
//           </button>
//         </div>
//       </div>

//       {/* Appointments Table */}
//       <div className="card border-0 shadow-lg" style={{ borderRadius: '25px', overflow: 'hidden' }}>
//         <div className="card-body p-0">
//           <div className="table-responsive">
//             <table className="table table-hover align-middle mb-0">
//               <thead className="bg-light">
//                 <tr>
//                   <th className="px-4 py-3">#</th>
//                   <th className="py-3">Patient</th>
//                   <th className="py-3">Date</th>
//                   <th className="py-3">Time</th>
//                   <th className="py-3">Status</th>
//                   <th className="py-3">Duration</th>
//                   <th className="py-3 text-center">Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {sortedAppointments.length === 0 ? (
//                   <tr>
//                     <td colSpan="7" className="text-center py-5">
//                       <i className="bi bi-calendar-x fs-1 text-muted d-block mb-3"></i>
//                       <h5 className="text-muted">No appointments found</h5>
//                       <p className="text-muted small">
//                         {selectedDate !== today 
//                           ? `No appointments scheduled for ${selectedDate}` 
//                           : "You have no appointments scheduled for today"}
//                       </p>
//                     </td>
//                   </tr>
//                 ) : (
//                   sortedAppointments.map((appt, index) => (
//                     <tr key={appt.appointmentId} className="appointment-row">
//                       <td className="px-4 fw-bold">{index + 1}</td>
//                       <td>
//                         <div className="d-flex align-items-center">
//                           <div className="bg-primary bg-opacity-10 rounded-circle p-2 me-2">
//                             <i className="bi bi-person text-primary"></i>
//                           </div>
//                           <div>
//                             <div className="fw-semibold">{getPatientName(appt.patientId)}</div>
//                             <small className="text-muted">ID: {appt.patientId}</small>
//                           </div>
//                         </div>
//                       </td>
//                       <td>
//                         <span className={appt.appointmentDate === today ? 'text-primary fw-semibold' : ''}>
//                           <i className="bi bi-calendar me-1"></i>
//                           {appt.appointmentDate}
//                         </span>
//                       </td>
//                       <td>
//                         <span className="badge bg-light text-dark px-3 py-2 rounded-pill">
//                           <i className="bi bi-clock me-1"></i>
//                           {appt.appointmentTime || "Not set"}
//                         </span>
//                       </td>
//                       <td>
//                         <span className={statusBadge(appt.status)}>
//                           <i className={`bi bi-${
//                             appt.status === "APPROVED" ? "check-circle" :
//                             appt.status === "COMPLETED" ? "check-all" :
//                             appt.status === "PENDING" ? "clock" :
//                             appt.status === "REJECTED" ? "x-circle" : "slash-circle"
//                           } me-1`}></i>
//                           {appt.status}
//                         </span>
//                       </td>
//                       <td>
//                         <small className="text-muted">30 min</small>
//                       </td>
//                       <td className="text-center">
//                         {appt.status === "PENDING" && (
//                           <div className="d-flex gap-2 justify-content-center">
//                             <button
//                               className="btn btn-success btn-sm rounded-pill px-3"
//                               onClick={() => updateStatus(appt.appointmentId, "APPROVED", appt.patientUserId)}
//                               disabled={actionLoading}
//                             >
//                               <i className="bi bi-check-circle me-1"></i>
//                               Approve
//                             </button>
//                             <button
//                               className="btn btn-danger btn-sm rounded-pill px-3"
//                               onClick={() => updateStatus(appt.appointmentId, "REJECTED", appt.patientUserId)}
//                               disabled={actionLoading}
//                             >
//                               <i className="bi bi-x-circle me-1"></i>
//                               Reject
//                             </button>
//                           </div>
//                         )}

//                         {appt.status === "APPROVED" && (
//                           <button
//                             className="btn btn-primary btn-sm rounded-pill px-3"
//                             onClick={() => updateStatus(appt.appointmentId, "COMPLETED", appt.patientUserId)}
//                             disabled={actionLoading}
//                           >
//                             <i className="bi bi-check-all me-1"></i>
//                             Mark Completed
//                           </button>
//                         )}

//                         {(appt.status === "COMPLETED" || appt.status === "REJECTED" || appt.status === "CANCELLED") && (
//                           <span className="text-muted small">
//                             <i className="bi bi-lock me-1"></i>
//                             No actions
//                           </span>
//                         )}
//                       </td>
//                     </tr>
//                   ))
//                 )}
//               </tbody>
//             </table>
//           </div>

//           {/* Today's Schedule Summary */}
//           {todayAppointments.length > 0 && (
//             <div className="bg-light p-3 border-top">
//               <div className="d-flex align-items-center">
//                 <i className="bi bi-info-circle text-primary me-2"></i>
//                 <small className="text-muted">
//                   You have <strong className="text-primary">{todayAppointments.length}</strong> appointment(s) today.
//                   Next appointment at {' '}
//                   <strong>
//                     {todayAppointments
//                       .filter(a => a.status !== "COMPLETED" && a.status !== "REJECTED" && a.status !== "CANCELLED")
//                       .sort((a, b) => (a.appointmentTime || "00:00").localeCompare(b.appointmentTime || "00:00"))[0]?.appointmentTime || "No pending appointments"}
//                   </strong>
//                 </small>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Quick Stats Footer */}
//       <div className="d-flex justify-content-between align-items-center mt-4 p-3 bg-white rounded-3 shadow-sm">
//         <div className="d-flex gap-3">
//           <div className="d-flex align-items-center">
//             <span className="badge bg-primary bg-opacity-10 text-primary rounded-circle p-2 me-2">
//               <i className="bi bi-calendar-check"></i>
//             </span>
//             <small>Total: {appointments.length}</small>
//           </div>
//           <div className="d-flex align-items-center">
//             <span className="badge bg-success bg-opacity-10 text-success rounded-circle p-2 me-2">
//               <i className="bi bi-check-circle"></i>
//             </span>
//             <small>Completed: {completedCount}</small>
//           </div>
//           <div className="d-flex align-items-center">
//             <span className="badge bg-warning bg-opacity-10 text-warning rounded-circle p-2 me-2">
//               <i className="bi bi-clock"></i>
//             </span>
//             <small>Pending: {pendingCount}</small>
//           </div>
//         </div>
//         <small className="text-muted">
//           Last updated: {new Date().toLocaleTimeString()}
//         </small>
//       </div>

//       <style>{`
//         .appointment-row {
//           transition: all 0.3s ease;
//         }
//         .appointment-row:hover {
//           background-color: #f8f9fa;
//           transform: translateX(5px);
//         }
//         .btn {
//           transition: all 0.2s ease;
//         }
//         .btn:hover {
//           transform: translateY(-2px);
//         }
//       `}</style>

//     </div>
//   );
// }

import { useEffect, useState } from "react";
import API from "../../api/api";
import { addNotification } from "../../utils/notificationService";

export default function DoctorDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [doctorId, setDoctorId] = useState(null);
  
  const fullName = localStorage.getItem("fullName");
  const userId = localStorage.getItem("userId");

  // ================= FETCH DOCTOR ID =================
  const fetchDoctor = async () => {
    try {
      const res = await API.get(`/doctors`);
      const doctor = res.data.data.find(d => d.userId == userId);

      if (doctor) {
        setDoctorId(doctor.doctorId);
      }
    } catch (err) {
      console.error("Error fetching doctor:", err);
    }
  };

  // ================= FETCH APPOINTMENTS =================
  const fetchAppointments = async (id) => {
    try {
      const res = await API.get(`/appointments/doctor/${id}`);
      setAppointments(res.data.data);
    } catch (err) {
      console.error("Error loading appointments:", err);
      setAppointments([]);
    }
  };

  // ================= UPDATE STATUS =================
  const updateStatus = async (appointmentId, status) => {
    try {
      await API.put(
        `/appointments/${appointmentId}/status?status=${status}`
      );
      fetchAppointments(doctorId);
      
      // Add notification
      if (status === "APPROVED") {
        addNotification(
          appt?.patientUserId,
          "Your appointment has been APPROVED by doctor.",
          "APPOINTMENT"
        );
      }
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  useEffect(() => {
    fetchDoctor();
  }, []);

  useEffect(() => {
    if (doctorId) {
      fetchAppointments(doctorId);
    }
  }, [doctorId]);

  // ================= STATS =================
  const today = new Date().toISOString().split("T")[0];

  const todayCount = appointments.filter(
    a => a.appointmentDate === today
  ).length;

  const completedCount = appointments.filter(
    a => a.status === "COMPLETED"
  ).length;

  const pendingCount = appointments.filter(
    a => a.status === "PENDING"
  ).length;

  const approvedCount = appointments.filter(
    a => a.status === "APPROVED"
  ).length;

  const totalPatients = new Set(appointments.map(a => a.patientId)).size;

  const statusBadge = (status) => {
    switch (status) {
      case "APPROVED":
        return "badge bg-primary";
      case "COMPLETED":
        return "badge bg-success";
      case "PENDING":
        return "badge bg-warning text-dark";
      case "REJECTED":
        return "badge bg-danger";
      case "CANCELLED":
        return "badge bg-secondary";
      default:
        return "badge bg-dark";
    }
  };

  return (
    <div className="container-fluid px-4 py-4">

      {/* Welcome Header with Gradient */}
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <h2 className="fw-bold mb-1" style={{ 
            background: 'linear-gradient(135deg, #0d6efd, #0dcaf0)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontSize: '2rem'
          }}>
            <i className="bi bi-person-badge-fill me-2"></i>
            Welcome, Dr. {fullName}
          </h2>
          <p className="text-muted mb-0">
            <i className="bi bi-calendar-check me-2"></i>
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>
        
        <button 
          className="btn btn-outline-primary rounded-pill px-4"
          onClick={() => doctorId && fetchAppointments(doctorId)}
        >
          <i className="bi bi-arrow-repeat me-2"></i>
          Refresh
        </button>
      </div>

      {/* Statistics Cards - Original functionality, new look */}
      <div className="row g-4 mb-4">
        <div className="col-md-3">
          <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '20px', background: 'linear-gradient(135deg, #667eea, #764ba2)' }}>
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <p className="text-white opacity-75 mb-1">Today's Appointments</p>
                  <h2 className="text-white fw-bold mb-0">{todayCount}</h2>
                  <small className="text-white opacity-75">
                    <i className="bi bi-calendar-day me-1"></i>
                    Today
                  </small>
                </div>
                <div className="bg-white bg-opacity-25 p-3 rounded-3">
                  <i className="bi bi-calendar-check text-white fs-1"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '20px', background: 'linear-gradient(135deg, #11998e, #38ef7d)' }}>
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <p className="text-white opacity-75 mb-1">Completed</p>
                  <h2 className="text-white fw-bold mb-0">{completedCount}</h2>
                  <small className="text-white opacity-75">
                    <i className="bi bi-arrow-up me-1"></i>
                    +{completedCount} total
                  </small>
                </div>
                <div className="bg-white bg-opacity-25 p-3 rounded-3">
                  <i className="bi bi-check-all text-white fs-1"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '20px', background: 'linear-gradient(135deg, #f093fb, #f5576c)' }}>
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <p className="text-white opacity-75 mb-1">Pending Approval</p>
                  <h2 className="text-white fw-bold mb-0">{pendingCount}</h2>
                  <small className="text-white opacity-75">
                    <i className="bi bi-clock me-1"></i>
                    Awaiting response
                  </small>
                </div>
                <div className="bg-white bg-opacity-25 p-3 rounded-3">
                  <i className="bi bi-clock-history text-white fs-1"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '20px', background: 'linear-gradient(135deg, #4facfe, #00f2fe)' }}>
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <p className="text-white opacity-75 mb-1">Total Patients</p>
                  <h2 className="text-white fw-bold mb-0">{totalPatients}</h2>
                  <small className="text-white opacity-75">
                    <i className="bi bi-people me-1"></i>
                    Unique patients
                  </small>
                </div>
                <div className="bg-white bg-opacity-25 p-3 rounded-3">
                  <i className="bi bi-people text-white fs-1"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Secondary Stats Row */}
      <div className="row g-3 mb-4">
        <div className="col-md-3">
          <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
            <div className="card-body p-3">
              <div className="d-flex align-items-center">
                <div className="bg-primary bg-opacity-10 p-2 rounded-3 me-2">
                  <i className="bi bi-calendar-check text-primary"></i>
                </div>
                <div>
                  <small className="text-muted d-block">Approved</small>
                  <span className="fw-bold">{approvedCount}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-md-3">
          <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
            <div className="card-body p-3">
              <div className="d-flex align-items-center">
                <div className="bg-warning bg-opacity-10 p-2 rounded-3 me-2">
                  <i className="bi bi-clock text-warning"></i>
                </div>
                <div>
                  <small className="text-muted d-block">Pending</small>
                  <span className="fw-bold">{pendingCount}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-md-3">
          <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
            <div className="card-body p-3">
              <div className="d-flex align-items-center">
                <div className="bg-danger bg-opacity-10 p-2 rounded-3 me-2">
                  <i className="bi bi-x-circle text-danger"></i>
                </div>
                <div>
                  <small className="text-muted d-block">Rejected/Cancelled</small>
                  <span className="fw-bold">
                    {appointments.filter(a => a.status === "REJECTED" || a.status === "CANCELLED").length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-md-3">
          <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
            <div className="card-body p-3">
              <div className="d-flex align-items-center">
                <div className="bg-success bg-opacity-10 p-2 rounded-3 me-2">
                  <i className="bi bi-check-circle text-success"></i>
                </div>
                <div>
                  <small className="text-muted d-block">Completion Rate</small>
                  <span className="fw-bold">
                    {appointments.length > 0 
                      ? Math.round((completedCount / appointments.length) * 100) 
                      : 0}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Appointments Header */}
      <div className="d-flex align-items-center mb-3">
        <h5 className="fw-bold mb-0">
          <i className="bi bi-calendar-week me-2 text-primary"></i>
          My Appointments
        </h5>
        <span className="ms-3 badge bg-light text-dark rounded-pill px-3 py-2">
          Total: {appointments.length}
        </span>
      </div>

      {/* Appointments Table - Original functionality, new look */}
      <div className="card border-0 shadow-lg" style={{ borderRadius: '20px', overflow: 'hidden' }}>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="bg-light">
                <tr>
                  <th className="px-4 py-3">#</th>
                  <th className="py-3">Patient ID</th>
                  <th className="py-3">Date</th>
                  <th className="py-3">Time</th>
                  <th className="py-3">Status</th>
                  <th className="py-3 text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {appointments.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center py-5">
                      <i className="bi bi-calendar-x fs-1 text-muted d-block mb-3"></i>
                      <h5 className="text-muted">No appointments found</h5>
                      <p className="text-muted small">Your appointments will appear here</p>
                    </td>
                  </tr>
                ) : (
                  appointments.map((appt, index) => (
                    <tr key={appt.appointmentId} className="appointment-row">
                      <td className="px-4 fw-bold">{index + 1}</td>
                      <td>
                        <div className="d-flex align-items-center">
                          <div className="bg-primary bg-opacity-10 rounded-circle p-2 me-2">
                            <i className="bi bi-person text-primary"></i>
                          </div>
                          <span className="fw-semibold">{appt.patientId}</span>
                        </div>
                      </td>
                      <td>
                        <span className={appt.appointmentDate === today ? 'text-primary fw-semibold' : ''}>
                          <i className="bi bi-calendar me-1"></i>
                          {appt.appointmentDate}
                        </span>
                      </td>
                      <td>
                        <span className="badge bg-light text-dark px-3 py-2 rounded-pill">
                          <i className="bi bi-clock me-1"></i>
                          {appt.appointmentTime || "Not set"}
                        </span>
                      </td>
                      <td>
                        <span className={`${statusBadge(appt.status)} px-3 py-2 rounded-pill`}>
                          {appt.status}
                        </span>
                      </td>
                      <td className="text-center">
                        {appt.status === "PENDING" && (
                          <div className="d-flex gap-2 justify-content-center">
                            <button
                              className="btn btn-success btn-sm rounded-pill px-3"
                              onClick={() => updateStatus(appt.appointmentId, "APPROVED")}
                            >
                              <i className="bi bi-check-circle me-1"></i>
                              Approve
                            </button>
                            <button
                              className="btn btn-danger btn-sm rounded-pill px-3"
                              onClick={() => updateStatus(appt.appointmentId, "REJECTED")}
                            >
                              <i className="bi bi-x-circle me-1"></i>
                              Reject
                            </button>
                          </div>
                        )}

                        {appt.status === "APPROVED" && (
                          <button
                            className="btn btn-primary btn-sm rounded-pill px-3"
                            onClick={() => updateStatus(appt.appointmentId, "COMPLETED")}
                          >
                            <i className="bi bi-check-all me-1"></i>
                            Mark Completed
                          </button>
                        )}

                        {(appt.status === "COMPLETED" || appt.status === "REJECTED" || appt.status === "CANCELLED") && (
                          <span className="text-muted small">
                            <i className="bi bi-check-circle-fill text-success me-1"></i>
                            Done
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Footer Stats */}
      <div className="d-flex justify-content-between align-items-center mt-4 p-3 bg-white rounded-3 shadow-sm">
        <div className="d-flex gap-3 flex-wrap">
          <div className="d-flex align-items-center">
            <span className="badge bg-primary bg-opacity-10 text-primary rounded-circle p-2 me-2">
              <i className="bi bi-calendar-check"></i>
            </span>
            <small>Today: {todayCount}</small>
          </div>
          <div className="d-flex align-items-center">
            <span className="badge bg-success bg-opacity-10 text-success rounded-circle p-2 me-2">
              <i className="bi bi-check-circle"></i>
            </span>
            <small>Completed: {completedCount}</small>
          </div>
          <div className="d-flex align-items-center">
            <span className="badge bg-warning bg-opacity-10 text-warning rounded-circle p-2 me-2">
              <i className="bi bi-clock"></i>
            </span>
            <small>Pending: {pendingCount}</small>
          </div>
        </div>
        <small className="text-muted">
          <i className="bi bi-clock me-1"></i>
          {new Date().toLocaleTimeString()}
        </small>
      </div>

      <style>{`
        .appointment-row {
          transition: all 0.3s ease;
        }
        .appointment-row:hover {
          background-color: #f8f9fa;
          transform: translateX(5px);
        }
        .btn {
          transition: all 0.2s ease;
        }
        .btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(0,0,0,0.1);
        }
        .badge.bg-primary {
          background: linear-gradient(135deg, #0d6efd, #0b5ed7) !important;
        }
        .badge.bg-success {
          background: linear-gradient(135deg, #198754, #157347) !important;
        }
        .badge.bg-warning {
          background: linear-gradient(135deg, #ffc107, #ffb300) !important;
        }
      `}</style>

    </div>
  );
}