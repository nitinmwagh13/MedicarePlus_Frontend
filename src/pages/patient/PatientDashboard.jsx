
// import { useEffect, useState } from "react";
// import API from "../../api/api";

// export default function PatientDashboard() {

//   const userId = localStorage.getItem("userId");

//   const [patientId, setPatientId] = useState(null);
//   const [appointments, setAppointments] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const [selectedAppointment, setSelectedAppointment] = useState(null);
//   const [rating, setRating] = useState(5);
//   const [comment, setComment] = useState("");

//   // ================= FETCH PATIENT =================
//   useEffect(() => {
//     API.get(`/patients/user/${userId}`)
//       .then(res => setPatientId(res.data.data.patientId));
//   }, []);

//   // ================= FETCH APPOINTMENTS =================
//   useEffect(() => {
//     if (!patientId) return;

//     API.get(`/appointments/patient/${patientId}`)
//       .then(res => setAppointments(res.data.data))
//       .finally(() => setLoading(false));
//   }, [patientId]);

//   // ================= SUBMIT FEEDBACK =================
//   const submitFeedback = async () => {
//     try {
//       await API.post("/patients/feedback", {
//         appointmentId: selectedAppointment.appointmentId,
//         doctorId: selectedAppointment.doctorId,
//         patientId: patientId,
//         rating: Number(rating),
//         comment
//       });

//       alert("✅ Feedback Submitted Successfully!");

//       setSelectedAppointment(null);
//       setComment("");
//       setRating(5);

//     } catch (err) {
//       alert(err.response?.data?.message || "Feedback already submitted!");
//     }
//   };

//   const statusBadge = (status) => {
//     switch (status) {
//       case "PENDING": return "badge bg-warning text-dark";
//       case "APPROVED": return "badge bg-success";
//       case "COMPLETED": return "badge bg-primary";
//       case "REJECTED": return "badge bg-danger";
//       default: return "badge bg-secondary";
//     }
//   };

//   return (
//     <div className="container">

//       <h3 className="mb-4">📊 Patient Dashboard</h3>

//       {loading ? (
//         <div className="text-center p-5">
//           <div className="spinner-border text-primary"></div>
//         </div>
//       ) : (
//         <div className="card shadow p-4">
//           <div className="table-responsive">
//             <table className="table table-hover">
//               <thead className="table-dark">
//                 <tr>
//                   <th>Date</th>
//                   <th>Time</th>
//                   <th>Doctor</th>
//                   <th>Status</th>
//                   <th>Action</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {appointments.map(a => (
//                   <tr key={a.appointmentId}>
//                     <td>{a.appointmentDate}</td>
//                     <td>{a.appointmentTime}</td>
//                     <td>{a.doctorId}</td>
//                     <td>
//                       <span className={statusBadge(a.status)}>
//                         {a.status}
//                       </span>
//                     </td>
//                     <td>
//                       {a.status === "COMPLETED" && (
//                         <button
//                           className="btn btn-warning btn-sm"
//                           onClick={() => setSelectedAppointment(a)}
//                         >
//                           ⭐ Give Feedback
//                         </button>
//                       )}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>

//             </table>
//           </div>
//         </div>
//       )}

//       {/* ================= FEEDBACK MODAL ================= */}
//       {selectedAppointment && (
//         <div className="modal show d-block">
//           <div className="modal-dialog modal-dialog-centered">
//             <div className="modal-content p-4">

//               <h5 className="mb-3">Rate Your Experience</h5>

//               <div className="mb-3 text-center">
//                 {[1,2,3,4,5].map(star => (
//                   <span
//                     key={star}
//                     style={{
//                       fontSize: "28px",
//                       cursor: "pointer",
//                       color: star <= rating ? "#ffc107" : "#ccc"
//                     }}
//                     onClick={() => setRating(star)}
//                   >
//                     ★
//                   </span>
//                 ))}
//               </div>

//               <textarea
//                 className="form-control mb-3"
//                 placeholder="Write your feedback..."
//                 value={comment}
//                 onChange={(e) => setComment(e.target.value)}
//               />

//               <div className="d-flex justify-content-end gap-2">
//                 <button
//                   className="btn btn-secondary"
//                   onClick={() => setSelectedAppointment(null)}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   className="btn btn-success"
//                   onClick={submitFeedback}
//                 >
//                   Submit
//                 </button>
//               </div>

//             </div>
//           </div>
//         </div>
//       )}

//     </div>
//   );
// }
import { useEffect, useState } from "react";
import API from "../../api/api";

export default function PatientDashboard() {
  const userId = localStorage.getItem("userId");
  
  const [patientId, setPatientId] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  // ================= FETCH PATIENT =================
  useEffect(() => {
    API.get(`/patients/user/${userId}`)
      .then(res => setPatientId(res.data.data.patientId));
  }, []);

  // ================= FETCH APPOINTMENTS =================
  useEffect(() => {
    if (!patientId) return;

    API.get(`/appointments/patient/${patientId}`)
      .then(res => setAppointments(res.data.data))
      .finally(() => setLoading(false));
  }, [patientId]);

  // ================= SUBMIT FEEDBACK =================
  const submitFeedback = async () => {
    try {
      await API.post("/patients/feedback", {
        appointmentId: selectedAppointment.appointmentId,
        doctorId: selectedAppointment.doctorId,
        patientId: patientId,
        rating: Number(rating),
        comment
      });

      alert("✅ Feedback Submitted Successfully!");

      setSelectedAppointment(null);
      setComment("");
      setRating(5);

    } catch (err) {
      alert(err.response?.data?.message || "Feedback already submitted!");
    }
  };

  const statusBadge = (status) => {
    switch (status) {
      case "PENDING": return "badge bg-warning text-dark";
      case "APPROVED": return "badge bg-success";
      case "COMPLETED": return "badge bg-primary";
      case "REJECTED": return "badge bg-danger";
      default: return "badge bg-secondary";
    }
  };

  // Calculate statistics
  const totalAppointments = appointments.length;
  const completedAppointments = appointments.filter(a => a.status === "COMPLETED").length;
  const pendingAppointments = appointments.filter(a => a.status === "PENDING").length;
  const approvedAppointments = appointments.filter(a => a.status === "APPROVED").length;

  return (
    <div className="container-fluid px-4 py-4">

      {/* Header with Gradient */}
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <h2 className="fw-bold mb-1" style={{ 
            background: 'linear-gradient(135deg, #0d6efd, #0dcaf0)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontSize: '2rem'
          }}>
            <i className="bi bi-person-circle me-2"></i>
            Patient Dashboard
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
          onClick={() => patientId && API.get(`/appointments/patient/${patientId}`).then(res => setAppointments(res.data.data))}
        >
          <i className="bi bi-arrow-repeat me-2"></i>
          Refresh
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="row g-4 mb-4">
        <div className="col-md-3">
          <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '20px', background: 'linear-gradient(135deg, #667eea, #764ba2)' }}>
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <p className="text-white opacity-75 mb-1">Total Appointments</p>
                  <h2 className="text-white fw-bold mb-0">{totalAppointments}</h2>
                  <small className="text-white opacity-75">
                    <i className="bi bi-calendar-check me-1"></i>
                    All time
                  </small>
                </div>
                <div className="bg-white bg-opacity-25 p-3 rounded-3">
                  <i className="bi bi-calendar-week text-white fs-1"></i>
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
                  <h2 className="text-white fw-bold mb-0">{completedAppointments}</h2>
                  <small className="text-white opacity-75">
                    <i className="bi bi-check-circle me-1"></i>
                    Done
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
                  <p className="text-white opacity-75 mb-1">Pending</p>
                  <h2 className="text-white fw-bold mb-0">{pendingAppointments}</h2>
                  <small className="text-white opacity-75">
                    <i className="bi bi-clock me-1"></i>
                    Awaiting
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
                  <p className="text-white opacity-75 mb-1">Approved</p>
                  <h2 className="text-white fw-bold mb-0">{approvedAppointments}</h2>
                  <small className="text-white opacity-75">
                    <i className="bi bi-check-circle me-1"></i>
                    Confirmed
                  </small>
                </div>
                <div className="bg-white bg-opacity-25 p-3 rounded-3">
                  <i className="bi bi-check-circle text-white fs-1"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Appointments Section Header */}
      <div className="d-flex align-items-center mb-3">
        <h5 className="fw-bold mb-0">
          <i className="bi bi-calendar-week me-2 text-primary"></i>
          My Appointments
        </h5>
        <span className="ms-3 badge bg-light text-dark rounded-pill px-3 py-2">
          Total: {totalAppointments}
        </span>
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }} role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 text-muted">Loading your appointments...</p>
        </div>
      ) : (
        /* Appointments Table */
        <div className="card border-0 shadow-lg" style={{ borderRadius: '20px', overflow: 'hidden' }}>
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="bg-light">
                  <tr>
                    <th className="px-4 py-3">Date</th>
                    <th className="py-3">Time</th>
                    <th className="py-3">Doctor</th>
                    <th className="py-3">Status</th>
                    <th className="py-3 text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="text-center py-5">
                        <i className="bi bi-calendar-x fs-1 text-muted d-block mb-3"></i>
                        <h5 className="text-muted">No appointments found</h5>
                        <p className="text-muted small">Book your first appointment to get started</p>
                        <button className="btn btn-primary rounded-pill px-4 mt-2">
                          <i className="bi bi-plus-circle me-2"></i>
                          Book Appointment
                        </button>
                      </td>
                    </tr>
                  ) : (
                    appointments.map((a, index) => {
                      const today = new Date().toISOString().split('T')[0];
                      return (
                        <tr key={a.appointmentId} className="appointment-row">
                          <td className="px-4">
                            <span className={a.appointmentDate === today ? 'text-primary fw-semibold' : ''}>
                              <i className="bi bi-calendar me-2"></i>
                              {a.appointmentDate}
                            </span>
                          </td>
                          <td>
                            <span className="badge bg-light text-dark px-3 py-2 rounded-pill">
                              <i className="bi bi-clock me-1"></i>
                              {a.appointmentTime || "Not set"}
                            </span>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <div className="bg-info bg-opacity-10 rounded-circle p-2 me-2">
                                <i className="bi bi-person-badge text-info"></i>
                              </div>
                              <span className="fw-semibold">Dr. #{a.doctorId}</span>
                            </div>
                          </td>
                          <td>
                            <span className={`${statusBadge(a.status)} px-3 py-2 rounded-pill`}>
                              <i className={`bi bi-${
                                a.status === "PENDING" ? "clock" :
                                a.status === "APPROVED" ? "check-circle" :
                                a.status === "COMPLETED" ? "check-all" :
                                a.status === "REJECTED" ? "x-circle" : "question"
                              } me-1`}></i>
                              {a.status}
                            </span>
                          </td>
                          <td className="text-center">
                            {a.status === "COMPLETED" ? (
                              <button
                                className="btn btn-warning btn-sm rounded-pill px-3"
                                onClick={() => setSelectedAppointment(a)}
                              >
                                <i className="bi bi-star-fill me-1"></i>
                                Give Feedback
                              </button>
                            ) : a.status === "PENDING" ? (
                              <span className="badge bg-warning bg-opacity-10 text-warning px-3 py-2 rounded-pill">
                                <i className="bi bi-hourglass-split me-1"></i>
                                Awaiting Approval
                              </span>
                            ) : a.status === "APPROVED" ? (
                              <span className="badge bg-success bg-opacity-10 text-success px-3 py-2 rounded-pill">
                                <i className="bi bi-check-circle me-1"></i>
                                Approved
                              </span>
                            ) : a.status === "REJECTED" ? (
                              <span className="badge bg-danger bg-opacity-10 text-danger px-3 py-2 rounded-pill">
                                <i className="bi bi-x-circle me-1"></i>
                                Rejected
                              </span>
                            ) : null}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Footer Stats */}
      {!loading && appointments.length > 0 && (
        <div className="d-flex justify-content-between align-items-center mt-4 p-3 bg-white rounded-3 shadow-sm">
          <div className="d-flex gap-3 flex-wrap">
            <div className="d-flex align-items-center">
              <span className="badge bg-primary bg-opacity-10 text-primary rounded-circle p-2 me-2">
                <i className="bi bi-calendar-check"></i>
              </span>
              <small>Total: {totalAppointments}</small>
            </div>
            <div className="d-flex align-items-center">
              <span className="badge bg-success bg-opacity-10 text-success rounded-circle p-2 me-2">
                <i className="bi bi-check-circle"></i>
              </span>
              <small>Completed: {completedAppointments}</small>
            </div>
            <div className="d-flex align-items-center">
              <span className="badge bg-warning bg-opacity-10 text-warning rounded-circle p-2 me-2">
                <i className="bi bi-clock"></i>
              </span>
              <small>Pending: {pendingAppointments}</small>
            </div>
          </div>
          <small className="text-muted">
            <i className="bi bi-clock me-1"></i>
            Last updated: {new Date().toLocaleTimeString()}
          </small>
        </div>
      )}

      {/* ================= FEEDBACK MODAL ================= */}
      {selectedAppointment && (
        <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0" style={{ borderRadius: '25px' }}>

              <div className="modal-header bg-warning text-white border-0" style={{ borderRadius: '25px 25px 0 0' }}>
                <h5 className="modal-title fw-bold">
                  <i className="bi bi-star-fill me-2"></i>
                  Rate Your Experience
                </h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setSelectedAppointment(null)}
                ></button>
              </div>

              <div className="modal-body p-4 text-center">

                {/* Doctor Info */}
                <div className="mb-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle p-3 d-inline-block mb-2">
                    <i className="bi bi-person-badge text-warning fs-2"></i>
                  </div>
                  <h6>Dr. #{selectedAppointment.doctorId}</h6>
                  <small className="text-muted">
                    {selectedAppointment.appointmentDate} at {selectedAppointment.appointmentTime}
                  </small>
                </div>

                {/* Star Rating */}
                <label className="form-label fw-semibold mb-2">Your Rating</label>
                <div className="mb-3">
                  {[1, 2, 3, 4, 5].map(star => (
                    <span
                      key={star}
                      style={{
                        fontSize: "40px",
                        cursor: "pointer",
                        color: star <= rating ? "#ffc107" : "#e4e5e9",
                        transition: 'all 0.2s ease',
                        display: 'inline-block',
                        margin: '0 5px'
                      }}
                      onClick={() => setRating(star)}
                      onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
                      onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-muted small mb-4">
                  {rating === 1 && "Poor"}
                  {rating === 2 && "Fair"}
                  {rating === 3 && "Good"}
                  {rating === 4 && "Very Good"}
                  {rating === 5 && "Excellent"}
                </p>

                {/* Comment */}
                <label className="form-label fw-semibold mb-2">Your Feedback</label>
                <textarea
                  className="form-control mb-3"
                  rows="3"
                  placeholder="Share your experience with the doctor..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  style={{ borderRadius: '15px', resize: 'none' }}
                />

              </div>

              <div className="modal-footer border-0 p-4">
                <button
                  className="btn btn-light rounded-pill px-4"
                  onClick={() => setSelectedAppointment(null)}
                >
                  Cancel
                </button>
                <button
                  className="btn btn-warning rounded-pill px-4"
                  onClick={submitFeedback}
                >
                  <i className="bi bi-send me-2"></i>
                  Submit Feedback
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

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
        .badge.bg-warning {
          background: linear-gradient(135deg, #ffc107, #ffb300) !important;
        }
        .badge.bg-success {
          background: linear-gradient(135deg, #198754, #157347) !important;
        }
        .badge.bg-primary {
          background: linear-gradient(135deg, #0d6efd, #0b5ed7) !important;
        }
        .badge.bg-danger {
          background: linear-gradient(135deg, #dc3545, #bb2d3b) !important;
        }
        .modal-content {
          animation: slideIn 0.3s ease;
        }
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

    </div>
  );
}