
// import { useEffect, useState, useMemo } from "react";
// import API from "../../api/api";
// import DashboardLayout from "../../layout/DashboardLayout";

// export default function AppointmentManagement() {

//   const role = localStorage.getItem("role");

//   const [appointments, setAppointments] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const [search, setSearch] = useState("");
//   const [filterStatus, setFilterStatus] = useState("ALL");

//   // Pagination
//   const [currentPage, setCurrentPage] = useState(1);
//   const pageSize = 5;

//   useEffect(() => {
//     fetchAppointments();
//   }, []);

//   const fetchAppointments = async () => {
//     try {
//       setLoading(true);
//       const res = await API.get("/appointments");
//       setAppointments(res.data.data);
//     } catch (error) {
//       console.error("Error fetching appointments");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const updateStatus = async (id, status) => {
//     if (!window.confirm("Are you sure to change status?")) return;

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

//   // ===== FILTERED DATA =====
//   const filteredAppointments = useMemo(() => {
//     return appointments.filter((a) => {
//       const matchesSearch =
//         a.patientId.toString().includes(search) ||
//         a.doctorId.toString().includes(search) ||
//         a.appointmentId.toString().includes(search);

//       const matchesStatus =
//         filterStatus === "ALL" || a.status === filterStatus;

//       return matchesSearch && matchesStatus;
//     });
//   }, [appointments, search, filterStatus]);

//   // ===== PAGINATION =====
//   const totalPages = Math.ceil(filteredAppointments.length / pageSize);
//   const paginatedAppointments = filteredAppointments.slice(
//     (currentPage - 1) * pageSize,
//     currentPage * pageSize
//   );

//   const statusBadge = (status) => {
//     switch (status) {
//       case "PENDING":
//         return "badge bg-warning text-dark";
//       case "APPROVED":
//         return "badge bg-primary";
//       case "COMPLETED":
//         return "badge bg-success";
//       case "REJECTED":
//         return "badge bg-danger";
//       case "CANCELLED":
//         return "badge bg-secondary";
//       default:
//         return "badge bg-dark";
//     }
//   };

//   return (
//     <DashboardLayout role={role}>
//       <div className="container-fluid px-4">

//         {/* HEADER */}
//         <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
//           <h3 className="fw-bold">Appointment Management</h3>
//           <button className="btn btn-outline-primary btn-sm" onClick={fetchAppointments}>
//             🔄 Refresh
//           </button>
//         </div>

//         {/* SEARCH + FILTER */}
//         <div className="row g-3 mb-4">

//           <div className="col-lg-4 col-md-6 col-12">
//             <input
//               type="text"
//               className="form-control"
//               placeholder="Search by ID, Patient, Doctor..."
//               value={search}
//               onChange={(e) => {
//                 setSearch(e.target.value);
//                 setCurrentPage(1);
//               }}
//             />
//           </div>

//           <div className="col-lg-3 col-md-6 col-12">
//             <select
//               className="form-select"
//               value={filterStatus}
//               onChange={(e) => {
//                 setFilterStatus(e.target.value);
//                 setCurrentPage(1);
//               }}
//             >
//               <option value="ALL">All Status</option>
//               <option value="PENDING">Pending</option>
//               <option value="APPROVED">Approved</option>
//               <option value="COMPLETED">Completed</option>
//               <option value="REJECTED">Rejected</option>
//               <option value="CANCELLED">Cancelled</option>
//             </select>
//           </div>

//         </div>

//         {/* TABLE */}
//         <div className="card shadow-sm border-0">
//           <div className="card-body table-responsive">

//             {loading ? (
//               <div className="text-center p-5">
//                 <div className="spinner-border text-primary"></div>
//               </div>
//             ) : (
//               <table className="table table-hover align-middle">

//                 <thead className="table-dark">
//                   <tr>
//                     <th>ID</th>
//                     <th>Patient</th>
//                     <th>Doctor</th>
//                     <th>Date</th>
//                     <th>Time</th>
//                     <th>Status</th>
//                     <th>Change</th>
//                     <th>Action</th>
//                   </tr>
//                 </thead>

//                 <tbody>
//                   {paginatedAppointments.length === 0 ? (
//                     <tr>
//                       <td colSpan="8" className="text-center py-4 text-muted">
//                         No Appointments Found
//                       </td>
//                     </tr>
//                   ) : (
//                     paginatedAppointments.map((a) => (
//                       <tr key={a.appointmentId}>
//                         <td>{a.appointmentId}</td>
//                         <td>{a.patientId}</td>
//                         <td>{a.doctorId}</td>
//                         <td>{a.appointmentDate}</td>
//                         <td>{a.appointmentTime}</td>

//                         <td>
//                           <span className={statusBadge(a.status)}>
//                             {a.status}
//                           </span>
//                         </td>

//                         <td>
//                           <select
//                             className="form-select form-select-sm"
//                             value={a.status}
//                             onChange={(e) =>
//                               updateStatus(a.appointmentId, e.target.value)
//                             }
//                           >
//                             <option value="PENDING">PENDING</option>
//                             <option value="APPROVED">APPROVED</option>
//                             <option value="REJECTED">REJECTED</option>
//                             <option value="COMPLETED">COMPLETED</option>
//                             <option value="CANCELLED">CANCELLED</option>
//                           </select>
//                         </td>

//                         <td>
//                           <button
//                             className="btn btn-outline-danger btn-sm"
//                             onClick={() => handleDelete(a.appointmentId)}
//                           >
//                             Delete
//                           </button>
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>

//               </table>
//             )}

//           </div>
//         </div>

//         {/* PAGINATION */}
//         {totalPages > 1 && (
//           <div className="d-flex justify-content-center mt-4">
//             <nav>
//               <ul className="pagination pagination-sm">

//                 <li className={`page-item ${currentPage === 1 && "disabled"}`}>
//                   <button
//                     className="page-link"
//                     onClick={() => setCurrentPage(currentPage - 1)}
//                   >
//                     Prev
//                   </button>
//                 </li>

//                 {[...Array(totalPages)].map((_, index) => (
//                   <li
//                     key={index}
//                     className={`page-item ${currentPage === index + 1 && "active"}`}
//                   >
//                     <button
//                       className="page-link"
//                       onClick={() => setCurrentPage(index + 1)}
//                     >
//                       {index + 1}
//                     </button>
//                   </li>
//                 ))}

//                 <li className={`page-item ${currentPage === totalPages && "disabled"}`}>
//                   <button
//                     className="page-link"
//                     onClick={() => setCurrentPage(currentPage + 1)}
//                   >
//                     Next
//                   </button>
//                 </li>

//               </ul>
//             </nav>
//           </div>
//         )}

//       </div>
//     </DashboardLayout>
//   );
// }
import { useEffect, useState, useMemo } from "react";
import API from "../../api/api";
import DashboardLayout from "../../layout/DashboardLayout";

export default function AppointmentManagement() {
  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");

  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  // Search and Filters
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [filterDate, setFilterDate] = useState("");
  const [sortBy, setSortBy] = useState("appointmentId");
  const [sortOrder, setSortOrder] = useState("desc");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState(null);
  const [notification, setNotification] = useState({ show: false, type: '', message: '' });

  // Statistics
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    completed: 0,
    rejected: 0,
    cancelled: 0,
    today: 0
  });

  const emptyForm = {
    patientId: "",
    doctorId: "",
    appointmentDate: "",
    appointmentTime: "",
    status: "PENDING",
    notes: ""
  };

  const [form, setForm] = useState(emptyForm);
  const [formErrors, setFormErrors] = useState({});

  // ================= FETCH DATA =================
  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const res = await API.get("/appointments", {
        headers: { Authorization: `Bearer ${token}` }
      });
      const appointmentsData = res.data.data || res.data || [];
      setAppointments(appointmentsData);
      
      // Calculate statistics
      const today = new Date().toISOString().split('T')[0];
      const stats = {
        total: appointmentsData.length,
        pending: appointmentsData.filter(a => a.status === "PENDING").length,
        approved: appointmentsData.filter(a => a.status === "APPROVED").length,
        completed: appointmentsData.filter(a => a.status === "COMPLETED").length,
        rejected: appointmentsData.filter(a => a.status === "REJECTED").length,
        cancelled: appointmentsData.filter(a => a.status === "CANCELLED").length,
        today: appointmentsData.filter(a => a.appointmentDate === today).length
      };
      setStats(stats);
      
    } catch (error) {
      console.error("Error fetching appointments:", error);
      showNotification('danger', 'Failed to fetch appointments');
    } finally {
      setLoading(false);
    }
  };

  const fetchPatients = async () => {
    try {
      const res = await API.get("/patients", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPatients(res.data.data || res.data || []);
    } catch (error) {
      console.error("Error fetching patients:", error);
    }
  };

  const fetchDoctors = async () => {
    try {
      const res = await API.get("/doctors", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setDoctors(res.data.data || res.data || []);
    } catch (error) {
      console.error("Error fetching doctors:", error);
    }
  };

  useEffect(() => {
    fetchAppointments();
    fetchPatients();
    fetchDoctors();
  }, []);

  // ================= NOTIFICATION =================
  const showNotification = (type, message) => {
    setNotification({ show: true, type, message });
    setTimeout(() => {
      setNotification({ show: false, type: '', message: '' });
    }, 3000);
  };

  // ================= FILTER, SORT, SEARCH =================
  const filteredAppointments = useMemo(() => {
    return appointments.filter((a) => {
      if (!a) return false;
      
      const patient = patients.find(p => (p.patientId || p.id) === a.patientId);
      const doctor = doctors.find(d => (d.doctorId || d.id) === a.doctorId);
      
      const patientName = patient?.fullName || `Patient #${a.patientId}`;
      const doctorName = doctor?.fullName || `Dr. #${a.doctorId}`;
      
      const matchesSearch =
        a.appointmentId?.toString().includes(search) ||
        a.patientId?.toString().includes(search) ||
        a.doctorId?.toString().includes(search) ||
        patientName.toLowerCase().includes(search.toLowerCase()) ||
        doctorName.toLowerCase().includes(search.toLowerCase()) ||
        a.appointmentDate?.includes(search);

      const matchesStatus = filterStatus === "ALL" || a.status === filterStatus;
      
      const matchesDate = !filterDate || a.appointmentDate === filterDate;

      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [appointments, patients, doctors, search, filterStatus, filterDate]);

  // Sort appointments
  const sortedAppointments = useMemo(() => {
    return [...filteredAppointments].sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];

      if (sortBy === "appointmentDate") {
        aValue = new Date(a.appointmentDate + ' ' + (a.appointmentTime || '00:00'));
        bValue = new Date(b.appointmentDate + ' ' + (b.appointmentTime || '00:00'));
      }

      if (aValue < bValue) return sortOrder === "asc" ? -1 : 1;
      if (aValue > bValue) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });
  }, [filteredAppointments, sortBy, sortOrder]);

  // ================= PAGINATION =================
  const totalPages = Math.ceil(sortedAppointments.length / pageSize);
  const indexOfLast = currentPage * pageSize;
  const indexOfFirst = indexOfLast - pageSize;
  const paginatedAppointments = sortedAppointments.slice(indexOfFirst, indexOfLast);

  // ================= CRUD OPERATIONS =================
  const updateStatus = async (id, status) => {
    if (!window.confirm(`Are you sure you want to change status to ${status}?`)) return;

    try {
      setActionLoading(true);
      await API.put(`/appointments/${id}/status?status=${status}`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      showNotification('success', `Appointment status updated to ${status}`);
      fetchAppointments();
    } catch (error) {
      console.error("Error updating status:", error);
      showNotification('danger', 'Failed to update status');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this appointment? This action cannot be undone.")) return;

    try {
      setActionLoading(true);
      await API.delete(`/appointments/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      showNotification('success', 'Appointment deleted successfully');
      fetchAppointments();
    } catch (error) {
      console.error("Error deleting appointment:", error);
      showNotification('danger', 'Failed to delete appointment');
    } finally {
      setActionLoading(false);
    }
  };

  const createAppointment = async (appointmentData) => {
    try {
      setActionLoading(true);
      await API.post("/appointments", appointmentData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      showNotification('success', 'Appointment created successfully');
      fetchAppointments();
      setShowModal(false);
      setForm(emptyForm);
    } catch (error) {
      console.error("Error creating appointment:", error);
      showNotification('danger', error.response?.data?.message || 'Failed to create appointment');
    } finally {
      setActionLoading(false);
    }
  };

  const updateAppointment = async (id, appointmentData) => {
    try {
      setActionLoading(true);
      await API.put(`/appointments/${id}`, appointmentData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      showNotification('success', 'Appointment updated successfully');
      fetchAppointments();
      setShowModal(false);
      setEditingAppointment(null);
      setForm(emptyForm);
    } catch (error) {
      console.error("Error updating appointment:", error);
      showNotification('danger', error.response?.data?.message || 'Failed to update appointment');
    } finally {
      setActionLoading(false);
    }
  };

  // ================= FORM HANDLERS =================
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (formErrors[name]) {
      setFormErrors({ ...formErrors, [name]: null });
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!form.patientId) errors.patientId = "Patient is required";
    if (!form.doctorId) errors.doctorId = "Doctor is required";
    if (!form.appointmentDate) errors.appointmentDate = "Date is required";
    if (!form.appointmentTime) errors.appointmentTime = "Time is required";
    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    if (editingAppointment) {
      updateAppointment(editingAppointment.appointmentId, form);
    } else {
      createAppointment(form);
    }
  };

  const openAddModal = () => {
    setEditingAppointment(null);
    setForm(emptyForm);
    setFormErrors({});
    setShowModal(true);
  };

  const openEditModal = (appointment) => {
    setEditingAppointment(appointment);
    setForm({
      patientId: appointment.patientId,
      doctorId: appointment.doctorId,
      appointmentDate: appointment.appointmentDate,
      appointmentTime: appointment.appointmentTime,
      status: appointment.status,
      notes: appointment.notes || ""
    });
    setFormErrors({});
    setShowModal(true);
  };

  // ================= HELPER FUNCTIONS =================
  const getPatientName = (patientId) => {
    const patient = patients.find(p => (p.patientId || p.id) === patientId);
    return patient?.fullName || `Patient #${patientId}`;
  };

  const getDoctorName = (doctorId) => {
    const doctor = doctors.find(d => (d.doctorId || d.id) === doctorId);
    return doctor?.fullName ? `Dr. ${doctor.fullName}` : `Dr. #${doctorId}`;
  };

  const statusBadge = (status) => {
    const badges = {
      PENDING: { bg: "warning", text: "dark", icon: "clock" },
      APPROVED: { bg: "primary", text: "white", icon: "check-circle" },
      COMPLETED: { bg: "success", text: "white", icon: "check-all" },
      REJECTED: { bg: "danger", text: "white", icon: "x-circle" },
      CANCELLED: { bg: "secondary", text: "white", icon: "slash-circle" }
    };
    const badge = badges[status] || { bg: "dark", text: "white", icon: "question" };
    
    return `badge bg-${badge.bg} bg-opacity-10 text-${badge.bg} px-3 py-2 rounded-pill`;
  };

  // Loading state
  if (loading) {
    return (
      <DashboardLayout role={role}>
        <div className="container-fluid px-4 py-5">
          <div className="text-center">
            <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }} role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3 text-muted">Loading appointments...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role={role}>
      <div className="container-fluid px-4 py-4">

        {/* Notification Toast */}
        {notification.show && (
          <div className={`alert alert-${notification.type} alert-dismissible fade show position-fixed top-0 end-0 m-3`} 
               style={{ zIndex: 9999, minWidth: '300px', boxShadow: '0 5px 20px rgba(0,0,0,0.15)' }}>
            <i className={`bi bi-${notification.type === 'success' ? 'check-circle' : 'exclamation-triangle'} me-2`}></i>
            {notification.message}
            <button type="button" className="btn-close" onClick={() => setNotification({ show: false })}></button>
          </div>
        )}

        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
          <div>
            <h2 className="fw-bold mb-1" style={{ 
              background: 'linear-gradient(135deg, #0d6efd, #0dcaf0)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontSize: '2.2rem'
            }}>
              <i className="bi bi-calendar-check-fill me-2"></i>
              Appointment Management
            </h2>
            <p className="text-muted mb-0">
              <i className="bi bi-clock-history me-2"></i>
              Schedule, track, and manage all appointments
            </p>
          </div>
          
          <button 
            className="btn btn-primary shadow-lg" 
            style={{ borderRadius: '15px', padding: '12px 25px' }}
            onClick={openAddModal}
            disabled={actionLoading}
          >
            <i className="bi bi-plus-circle me-2"></i>
            New Appointment
          </button>
        </div>

        {/* Statistics Cards */}
        <div className="row g-3 mb-4">
          <div className="col-md-3">
            <div className="card border-0 shadow-sm" style={{ borderRadius: '20px' }}>
              <div className="card-body p-3">
                <div className="d-flex align-items-center">
                  <div className="bg-primary bg-opacity-10 p-3 rounded-3 me-3">
                    <i className="bi bi-calendar-check text-primary fs-4"></i>
                  </div>
                  <div>
                    <h6 className="text-muted mb-1">Total</h6>
                    <h3 className="fw-bold mb-0">{stats.total}</h3>
                    <small className="text-success">
                      <i className="bi bi-calendar-day me-1"></i>
                      {stats.today} today
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card border-0 shadow-sm" style={{ borderRadius: '20px' }}>
              <div className="card-body p-3">
                <div className="d-flex align-items-center">
                  <div className="bg-warning bg-opacity-10 p-3 rounded-3 me-3">
                    <i className="bi bi-clock text-warning fs-4"></i>
                  </div>
                  <div>
                    <h6 className="text-muted mb-1">Pending</h6>
                    <h3 className="fw-bold mb-0">{stats.pending}</h3>
                    <small className="text-warning">Awaiting approval</small>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card border-0 shadow-sm" style={{ borderRadius: '20px' }}>
              <div className="card-body p-3">
                <div className="d-flex align-items-center">
                  <div className="bg-success bg-opacity-10 p-3 rounded-3 me-3">
                    <i className="bi bi-check-circle text-success fs-4"></i>
                  </div>
                  <div>
                    <h6 className="text-muted mb-1">Approved</h6>
                    <h3 className="fw-bold mb-0">{stats.approved}</h3>
                    <small className="text-success">Confirmed</small>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card border-0 shadow-sm" style={{ borderRadius: '20px' }}>
              <div className="card-body p-3">
                <div className="d-flex align-items-center">
                  <div className="bg-info bg-opacity-10 p-3 rounded-3 me-3">
                    <i className="bi bi-check-all text-info fs-4"></i>
                  </div>
                  <div>
                    <h6 className="text-muted mb-1">Completed</h6>
                    <h3 className="fw-bold mb-0">{stats.completed}</h3>
                    <small className="text-info">Done</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filters Card */}
        <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '20px' }}>
          <div className="card-body p-4">
            <div className="row g-3">
              
              {/* Search */}
              <div className="col-lg-4">
                <div className="input-group" style={{ borderRadius: '12px', overflow: 'hidden' }}>
                  <span className="input-group-text bg-light border-0">
                    <i className="bi bi-search"></i>
                  </span>
                  <input
                    type="text"
                    className="form-control border-0 bg-light"
                    placeholder="Search by ID, patient, doctor..."
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setCurrentPage(1);
                    }}
                  />
                  {search && (
                    <button 
                      className="btn btn-light border-0"
                      onClick={() => setSearch("")}
                    >
                      <i className="bi bi-x"></i>
                    </button>
                  )}
                </div>
              </div>

              {/* Status Filter */}
              <div className="col-lg-2">
                <select
                  className="form-select bg-light border-0"
                  style={{ borderRadius: '12px', height: '45px' }}
                  value={filterStatus}
                  onChange={(e) => {
                    setFilterStatus(e.target.value);
                    setCurrentPage(1);
                  }}
                >
                  <option value="ALL">📊 All Status</option>
                  <option value="PENDING">⏳ Pending</option>
                  <option value="APPROVED">✅ Approved</option>
                  <option value="COMPLETED">🎉 Completed</option>
                  <option value="REJECTED">❌ Rejected</option>
                  <option value="CANCELLED">🚫 Cancelled</option>
                </select>
              </div>

              {/* Date Filter */}
              <div className="col-lg-2">
                <input
                  type="date"
                  className="form-control bg-light border-0"
                  style={{ borderRadius: '12px', height: '45px' }}
                  value={filterDate}
                  onChange={(e) => {
                    setFilterDate(e.target.value);
                    setCurrentPage(1);
                  }}
                />
              </div>

              {/* Sort By */}
              <div className="col-lg-2">
                <select
                  className="form-select bg-light border-0"
                  style={{ borderRadius: '12px', height: '45px' }}
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="appointmentId">🆔 Sort by ID</option>
                  <option value="appointmentDate">📅 Sort by Date</option>
                  <option value="status">🏷️ Sort by Status</option>
                </select>
              </div>

              {/* Page Size */}
              <div className="col-lg-2">
                <select
                  className="form-select bg-light border-0"
                  style={{ borderRadius: '12px', height: '45px' }}
                  value={pageSize}
                  onChange={(e) => {
                    setPageSize(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                >
                  <option value={5}>5 per page</option>
                  <option value={10}>10 per page</option>
                  <option value={20}>20 per page</option>
                  <option value={50}>50 per page</option>
                </select>
              </div>

            </div>
          </div>
        </div>

        {/* Appointments Table */}
        <div className="card border-0 shadow-lg" style={{ borderRadius: '25px', overflow: 'hidden' }}>
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="bg-light">
                  <tr>
                    <th className="px-4 py-3">ID</th>
                    <th className="py-3">Patient</th>
                    <th className="py-3">Doctor</th>
                    <th className="py-3">Date & Time</th>
                    <th className="py-3">Status</th>
                    <th className="py-3">Notes</th>
                    <th className="py-3">Change Status</th>
                    <th className="py-3 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedAppointments.length === 0 ? (
                    <tr>
                      <td colSpan="8" className="text-center py-5">
                        <i className="bi bi-calendar-x fs-1 text-muted d-block mb-3"></i>
                        <h5 className="text-muted">No appointments found</h5>
                        <p className="text-muted small">Try adjusting your filters or create a new appointment</p>
                      </td>
                    </tr>
                  ) : (
                    paginatedAppointments.map((apt) => (
                      <tr key={apt.appointmentId} className="appointment-row">
                        <td className="px-4 fw-bold">#{apt.appointmentId}</td>
                        <td>
                          <div className="d-flex align-items-center">
                            <div className="bg-primary bg-opacity-10 rounded-circle p-2 me-2">
                              <i className="bi bi-person text-primary"></i>
                            </div>
                            <div>
                              <div className="fw-semibold">{getPatientName(apt.patientId)}</div>
                              <small className="text-muted">ID: {apt.patientId}</small>
                            </div>
                          </div>
                        </td>
                        <td>
                          <div className="d-flex align-items-center">
                            <div className="bg-info bg-opacity-10 rounded-circle p-2 me-2">
                              <i className="bi bi-person-badge text-info"></i>
                            </div>
                            <div>
                              <div className="fw-semibold">{getDoctorName(apt.doctorId)}</div>
                              <small className="text-muted">ID: {apt.doctorId}</small>
                            </div>
                          </div>
                        </td>
                        <td>
                          <div>
                            <div className="fw-semibold">{apt.appointmentDate}</div>
                            <small className="text-muted">
                              <i className="bi bi-clock me-1"></i>
                              {apt.appointmentTime || "Not set"}
                            </small>
                          </div>
                        </td>
                        <td>
                          <span className={statusBadge(apt.status)}>
                            <i className={`bi bi-${apt.status === "PENDING" ? "clock" : 
                                                   apt.status === "APPROVED" ? "check-circle" :
                                                   apt.status === "COMPLETED" ? "check-all" :
                                                   apt.status === "REJECTED" ? "x-circle" : "slash-circle"} me-1`}>
                            </i>
                            {apt.status}
                          </span>
                        </td>
                        <td>
                          <span className="text-muted small">
                            {apt.notes ? (
                              <span title={apt.notes}>
                                <i className="bi bi-chat-text me-1"></i>
                                {apt.notes.substring(0, 20)}...
                              </span>
                            ) : (
                              <span className="text-muted">—</span>
                            )}
                          </span>
                        </td>
                        <td>
                          <select
                            className="form-select form-select-sm bg-light border-0"
                            style={{ borderRadius: '10px', width: '130px' }}
                            value={apt.status}
                            onChange={(e) => updateStatus(apt.appointmentId, e.target.value)}
                            disabled={actionLoading}
                          >
                            <option value="PENDING">⏳ Pending</option>
                            <option value="APPROVED">✅ Approved</option>
                            <option value="REJECTED">❌ Rejected</option>
                            <option value="COMPLETED">🎉 Completed</option>
                            <option value="CANCELLED">🚫 Cancelled</option>
                          </select>
                        </td>
                        <td className="text-center">
                          <div className="d-flex gap-2 justify-content-center">
                            <button 
                              className="btn btn-warning btn-sm rounded-circle" 
                              title="Edit Appointment"
                              onClick={() => openEditModal(apt)}
                              disabled={actionLoading}
                              style={{ width: '35px', height: '35px' }}
                            >
                              <i className="bi bi-pencil"></i>
                            </button>
                            <button 
                              className="btn btn-danger btn-sm rounded-circle" 
                              title="Delete Appointment"
                              onClick={() => handleDelete(apt.appointmentId)}
                              disabled={actionLoading}
                              style={{ width: '35px', height: '35px' }}
                            >
                              <i className="bi bi-trash"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="d-flex justify-content-between align-items-center px-4 py-3 border-top">
                <div className="text-muted small">
                  Showing {indexOfFirst + 1} to {Math.min(indexOfLast, sortedAppointments.length)} of {sortedAppointments.length} appointments
                </div>
                
                <nav>
                  <ul className="pagination pagination-md mb-0">
                    <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                      <button 
                        className="page-link" 
                        onClick={() => setCurrentPage(currentPage - 1)}
                        style={{ borderRadius: '10px 0 0 10px' }}
                      >
                        <i className="bi bi-chevron-left"></i>
                      </button>
                    </li>
                    
                    {[...Array(totalPages)].map((_, index) => {
                      const pageNum = index + 1;
                      if (
                        pageNum === 1 ||
                        pageNum === totalPages ||
                        (pageNum >= currentPage - 1 && pageNum <= currentPage + 1)
                      ) {
                        return (
                          <li key={index} className={`page-item ${currentPage === pageNum ? 'active' : ''}`}>
                            <button 
                              className="page-link" 
                              onClick={() => setCurrentPage(pageNum)}
                            >
                              {pageNum}
                            </button>
                          </li>
                        );
                      } else if (pageNum === currentPage - 2 || pageNum === currentPage + 2) {
                        return <li key={index} className="page-item disabled"><span className="page-link">...</span></li>;
                      }
                      return null;
                    })}
                    
                    <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                      <button 
                        className="page-link" 
                        onClick={() => setCurrentPage(currentPage + 1)}
                        style={{ borderRadius: '0 10px 10px 0' }}
                      >
                        <i className="bi bi-chevron-right"></i>
                      </button>
                    </li>
                  </ul>
                </nav>
              </div>
            )}
          </div>
        </div>

        {/* Appointment Modal */}
        {showModal && (
          <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content border-0" style={{ borderRadius: '25px' }}>
                
                <div className="modal-header bg-primary text-white border-0" style={{ borderRadius: '25px 25px 0 0' }}>
                  <h5 className="modal-title fw-bold">
                    <i className={`bi ${editingAppointment ? 'bi-pencil-square' : 'bi-calendar-plus'} me-2`}></i>
                    {editingAppointment ? 'Edit Appointment' : 'New Appointment'}
                  </h5>
                  <button
                    type="button"
                    className="btn-close btn-close-white"
                    onClick={() => {
                      setShowModal(false);
                      setEditingAppointment(null);
                      setForm(emptyForm);
                    }}
                    disabled={actionLoading}
                  ></button>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="modal-body p-4">
                    
                    <div className="row g-3">
                      
                      {/* Patient Selection */}
                      <div className="col-12">
                        <label className="form-label fw-semibold">
                          <i className="bi bi-person me-2 text-primary"></i>
                          Patient <span className="text-danger">*</span>
                        </label>
                        <select
                          name="patientId"
                          className={`form-select ${formErrors.patientId ? 'is-invalid' : ''}`}
                          value={form.patientId}
                          onChange={handleInputChange}
                          disabled={actionLoading}
                          style={{ borderRadius: '12px' }}
                        >
                          <option value="">Select Patient</option>
                          {patients.map(p => (
                            <option key={p.patientId || p.id} value={p.patientId || p.id}>
                              {p.fullName} (ID: {p.patientId || p.id})
                            </option>
                          ))}
                        </select>
                        {formErrors.patientId && (
                          <div className="invalid-feedback">{formErrors.patientId}</div>
                        )}
                      </div>

                      {/* Doctor Selection */}
                      <div className="col-12">
                        <label className="form-label fw-semibold">
                          <i className="bi bi-person-badge me-2 text-primary"></i>
                          Doctor <span className="text-danger">*</span>
                        </label>
                        <select
                          name="doctorId"
                          className={`form-select ${formErrors.doctorId ? 'is-invalid' : ''}`}
                          value={form.doctorId}
                          onChange={handleInputChange}
                          disabled={actionLoading}
                          style={{ borderRadius: '12px' }}
                        >
                          <option value="">Select Doctor</option>
                          {doctors.map(d => (
                            <option key={d.doctorId || d.id} value={d.doctorId || d.id}>
                              Dr. {d.fullName} ({d.specialization})
                            </option>
                          ))}
                        </select>
                        {formErrors.doctorId && (
                          <div className="invalid-feedback">{formErrors.doctorId}</div>
                        )}
                      </div>

                      {/* Date and Time */}
                      <div className="col-md-6">
                        <label className="form-label fw-semibold">
                          <i className="bi bi-calendar me-2 text-primary"></i>
                          Date <span className="text-danger">*</span>
                        </label>
                        <input
                          type="date"
                          name="appointmentDate"
                          className={`form-control ${formErrors.appointmentDate ? 'is-invalid' : ''}`}
                          value={form.appointmentDate}
                          onChange={handleInputChange}
                          min={new Date().toISOString().split('T')[0]}
                          disabled={actionLoading}
                          style={{ borderRadius: '12px' }}
                        />
                        {formErrors.appointmentDate && (
                          <div className="invalid-feedback">{formErrors.appointmentDate}</div>
                        )}
                      </div>

                      <div className="col-md-6">
                        <label className="form-label fw-semibold">
                          <i className="bi bi-clock me-2 text-primary"></i>
                          Time <span className="text-danger">*</span>
                        </label>
                        <input
                          type="time"
                          name="appointmentTime"
                          className={`form-control ${formErrors.appointmentTime ? 'is-invalid' : ''}`}
                          value={form.appointmentTime}
                          onChange={handleInputChange}
                          disabled={actionLoading}
                          style={{ borderRadius: '12px' }}
                        />
                        {formErrors.appointmentTime && (
                          <div className="invalid-feedback">{formErrors.appointmentTime}</div>
                        )}
                      </div>

                      {/* Status (for edit only) */}
                      {editingAppointment && (
                        <div className="col-12">
                          <label className="form-label fw-semibold">
                            <i className="bi bi-tag me-2 text-primary"></i>
                            Status
                          </label>
                          <select
                            name="status"
                            className="form-select"
                            value={form.status}
                            onChange={handleInputChange}
                            disabled={actionLoading}
                            style={{ borderRadius: '12px' }}
                          >
                            <option value="PENDING">Pending</option>
                            <option value="APPROVED">Approved</option>
                            <option value="REJECTED">Rejected</option>
                            <option value="COMPLETED">Completed</option>
                            <option value="CANCELLED">Cancelled</option>
                          </select>
                        </div>
                      )}

                      {/* Notes */}
                      <div className="col-12">
                        <label className="form-label fw-semibold">
                          <i className="bi bi-chat-text me-2 text-primary"></i>
                          Notes
                        </label>
                        <textarea
                          name="notes"
                          className="form-control"
                          rows="2"
                          placeholder="Any special instructions or notes..."
                          value={form.notes}
                          onChange={handleInputChange}
                          disabled={actionLoading}
                          style={{ borderRadius: '12px' }}
                        ></textarea>
                      </div>

                    </div>

                  </div>

                  <div className="modal-footer border-0 p-4">
                    <button
                      type="button"
                      className="btn btn-light rounded-pill px-4"
                      onClick={() => {
                        setShowModal(false);
                        setEditingAppointment(null);
                        setForm(emptyForm);
                      }}
                      disabled={actionLoading}
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit" 
                      className="btn btn-primary rounded-pill px-4"
                      disabled={actionLoading}
                    >
                      {actionLoading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          {editingAppointment ? 'Updating...' : 'Creating...'}
                        </>
                      ) : (
                        <>
                          <i className={`bi ${editingAppointment ? 'bi-check-circle' : 'bi-calendar-plus'} me-2`}></i>
                          {editingAppointment ? 'Update' : 'Create Appointment'}
                        </>
                      )}
                    </button>
                  </div>
                </form>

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
          .page-item.active .page-link {
            background: linear-gradient(135deg, #0d6efd, #0b5ed7);
            border-color: #0d6efd;
          }
          .page-link {
            color: #0d6efd;
            border: none;
            margin: 0 2px;
            border-radius: 8px !important;
          }
        `}</style>

      </div>
    </DashboardLayout>
  );
}