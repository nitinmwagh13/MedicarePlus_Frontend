

// import { useEffect, useState } from "react";
// import API from "../../api/api";
// import DashboardLayout from "../../layout/DashboardLayout";

// export default function DoctorManagement() {

//   const role = localStorage.getItem("role");

//   const [doctors, setDoctors] = useState([]);
//   const [search, setSearch] = useState("");
//   const [showModal, setShowModal] = useState(false);
//   const [editingDoctor, setEditingDoctor] = useState(null);

//   const [form, setForm] = useState({
//     fullName: "",
//     email: "",
//     password: "",
//     phone: "",
//     specialization: "",
//     experienceYears: "",
//     consultationFee: "",
//     bio: "",
//   });

//   // ================= FETCH DOCTORS =================
//   const fetchDoctors = async () => {
//     try {
//       const res = await API.get("/doctors");
//       setDoctors(res.data.data);
//     } catch (error) {
//       console.error("Error fetching doctors", error);
//     }
//   };

//   useEffect(() => {
//     fetchDoctors();
//   }, []);

//   // ================= SEARCH FILTER =================
//   const filteredDoctors = doctors.filter((doc) =>
//     doc.fullName?.toLowerCase().includes(search.toLowerCase()) ||
//     doc.email?.toLowerCase().includes(search.toLowerCase()) ||
//     doc.specialization?.toLowerCase().includes(search.toLowerCase())
//   );

//   // ================= HANDLE INPUT =================
//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   // ================= OPEN ADD =================
//   const openAddModal = () => {
//     setEditingDoctor(null);
//     setForm({
//       fullName: "",
//       email: "",
//       password: "",
//       phone: "",
//       specialization: "",
//       experienceYears: "",
//       consultationFee: "",
//       bio: "",
//     });
//     setShowModal(true);
//   };

//   // ================= OPEN EDIT =================
//   const openEditModal = (doctor) => {
//     setEditingDoctor(doctor);
//     setForm({
//       fullName: doctor.fullName || "",
//       email: doctor.email || "",
//       password: "",
//       phone: doctor.phone || "",
//       specialization: doctor.specialization,
//       experienceYears: doctor.experienceYears,
//       consultationFee: doctor.consultationFee,
//       bio: doctor.bio,
//     });
//     setShowModal(true);
//   };

//   // ================= SAVE =================
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       if (editingDoctor) {
//         await API.put(`/doctors/${editingDoctor.doctorId}`, form);
//       } else {
//         await API.post("/doctors", form);
//       }

//       setShowModal(false);
//       fetchDoctors();

//     } catch (error) {
//       alert("Error saving doctor");
//     }
//   };

//   // ================= DELETE =================
//   const handleDelete = async (doctorId) => {
//     if (!window.confirm("Delete this doctor?")) return;

//     try {
//       await API.delete(`/doctors/${doctorId}`);
//       fetchDoctors();
//     } catch (error) {
//       alert("Delete failed");
//     }
//   };

//   return (
//     <DashboardLayout role={role}>
//       <div className="container-fluid">

//         {/* HEADER */}
//         <div className="d-flex justify-content-between align-items-center mb-4">
//           <h3 className="fw-bold">Doctor Management</h3>
//           <button className="btn btn-primary" onClick={openAddModal}>
//             + Add Doctor
//           </button>
//         </div>

//         {/* SEARCH BAR */}
//         <div className="card shadow-sm mb-4">
//           <div className="card-body">
//             <input
//               type="text"
//               className="form-control"
//               placeholder="🔍 Search by name, email or specialization..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//             />
//           </div>
//         </div>

//         {/* TABLE */}
//         <div className="card shadow-sm">
//           <div className="card-body table-responsive">

//             <table className="table table-hover align-middle">

//               <thead className="table-dark">
//                 <tr>
//                   <th>ID</th>
//                   <th>Name</th>
//                   <th>Specialization</th>
//                   <th>Experience</th>
//                   <th>Fee</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {filteredDoctors.length === 0 ? (
//                   <tr>
//                     <td colSpan="6" className="text-center text-muted py-4">
//                       No Doctors Found
//                     </td>
//                   </tr>
//                 ) : (
//                   filteredDoctors.map((doc) => (
//                     <tr key={doc.doctorId}>
//                       <td>{doc.doctorId}</td>
//                       <td className="fw-semibold">{doc.fullName}</td>
//                       <td>
//                         <span className="badge bg-info text-dark">
//                           {doc.specialization}
//                         </span>
//                       </td>
//                       <td>{doc.experienceYears} yrs</td>
//                       <td>₹{doc.consultationFee}</td>

//                       <td>
//                         <button
//                           className="btn btn-sm btn-warning me-2"
//                           onClick={() => openEditModal(doc)}
//                         >
//                           Edit
//                         </button>

//                         <button
//                           className="btn btn-sm btn-danger"
//                           onClick={() => handleDelete(doc.doctorId)}
//                         >
//                           Delete
//                         </button>
//                       </td>
//                     </tr>
//                   ))
//                 )}
//               </tbody>

//             </table>

//           </div>
//         </div>

//         {/* MODAL */}
//         {showModal && (
//           <div className="modal fade show d-block">
//             <div className="modal-dialog modal-lg">
//               <div className="modal-content">

//                 <div className="modal-header">
//                   <h5 className="modal-title">
//                     {editingDoctor ? "Edit Doctor" : "Add Doctor"}
//                   </h5>
//                   <button
//                     type="button"
//                     className="btn-close"
//                     onClick={() => setShowModal(false)}
//                   ></button>
//                 </div>

//                 <form onSubmit={handleSubmit}>
//                   <div className="modal-body">

//                     <input
//                       type="text"
//                       name="fullName"
//                       placeholder="Full Name"
//                       className="form-control mb-3"
//                       value={form.fullName}
//                       onChange={handleChange}
//                       required
//                     />

//                     <input
//                       type="email"
//                       name="email"
//                       placeholder="Email"
//                       className="form-control mb-3"
//                       value={form.email}
//                       onChange={handleChange}
//                       required
//                     />

//                     {!editingDoctor && (
//                       <input
//                         type="password"
//                         name="password"
//                         placeholder="Password"
//                         className="form-control mb-3"
//                         value={form.password}
//                         onChange={handleChange}
//                         required
//                       />
//                     )}

//                     <input
//                       type="text"
//                       name="phone"
//                       placeholder="Phone"
//                       className="form-control mb-3"
//                       value={form.phone}
//                       onChange={handleChange}
//                       required
//                     />

//                     <input
//                       type="text"
//                       name="specialization"
//                       placeholder="Specialization"
//                       className="form-control mb-3"
//                       value={form.specialization}
//                       onChange={handleChange}
//                       required
//                     />

//                     <input
//                       type="number"
//                       name="experienceYears"
//                       placeholder="Experience Years"
//                       className="form-control mb-3"
//                       value={form.experienceYears}
//                       onChange={handleChange}
//                       required
//                     />

//                     <input
//                       type="number"
//                       name="consultationFee"
//                       placeholder="Consultation Fee"
//                       className="form-control mb-3"
//                       value={form.consultationFee}
//                       onChange={handleChange}
//                       required
//                     />

//                     <textarea
//                       name="bio"
//                       placeholder="Doctor Bio"
//                       className="form-control"
//                       value={form.bio}
//                       onChange={handleChange}
//                     ></textarea>

//                   </div>

//                   <div className="modal-footer">
//                     <button
//                       type="button"
//                       className="btn btn-secondary"
//                       onClick={() => setShowModal(false)}
//                     >
//                       Cancel
//                     </button>

//                     <button type="submit" className="btn btn-primary">
//                       {editingDoctor ? "Update Doctor" : "Create Doctor"}
//                     </button>
//                   </div>

//                 </form>

//               </div>
//             </div>
//           </div>
//         )}

//       </div>
//     </DashboardLayout>
//   );
// }
import { useEffect, useState } from "react";
import API from "../../api/api";
import DashboardLayout from "../../layout/DashboardLayout";

export default function DoctorManagement() {
  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");
  
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedSpecialization, setSelectedSpecialization] = useState("ALL");
  const [sortBy, setSortBy] = useState("doctorId");
  const [sortOrder, setSortOrder] = useState("asc");
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  
  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [formErrors, setFormErrors] = useState({});
  const [actionLoading, setActionLoading] = useState(false);
  const [notification, setNotification] = useState({ show: false, type: '', message: '' });

  // Statistics
  const [stats, setStats] = useState({
    total: 0,
    specializations: [],
    avgExperience: 0,
    avgFee: 0,
    newThisMonth: 0
  });

  const emptyForm = {
    fullName: "",
    email: "",
    password: "",
    phone: "",
    specialization: "",
    experienceYears: "",
    consultationFee: "",
    qualification: "",
    availableDays: "",
    availableTime: "",
    bio: "",
  };

  const [form, setForm] = useState(emptyForm);

  // ================= FETCH DOCTORS =================
  const fetchDoctors = async () => {
    try {
      setLoading(true);
      
      // Try different possible endpoints
      let response;
      try {
        // First try the doctors endpoint (which works for patients)
        response = await API.get("/doctors", {
          headers: { Authorization: `Bearer ${token}` }
        });
      } catch (error) {
        if (error.response?.status === 404) {
          // If /doctors fails, try /admin/doctors
          response = await API.get("/admin/doctors", {
            headers: { Authorization: `Bearer ${token}` }
          });
        } else {
          throw error;
        }
      }
      
      // Handle different response structures
      const doctorsData = response.data.data || response.data || [];
      setDoctors(doctorsData);
      
      // Calculate statistics
      const total = doctorsData.length;
      
      // Count specializations
      const specCount = {};
      let totalExperience = 0;
      let totalFee = 0;
      let newThisMonth = 0;
      
      doctorsData.forEach(doc => {
        // Count specializations
        const spec = doc.specialization || "General";
        specCount[spec] = (specCount[spec] || 0) + 1;
        
        // Sum experience and fees
        totalExperience += parseInt(doc.experienceYears) || 0;
        totalFee += parseInt(doc.consultationFee) || 0;
        
        // Calculate new this month if createdAt exists
        if (doc.createdAt) {
          const createdDate = new Date(doc.createdAt);
          const now = new Date();
          if (createdDate.getMonth() === now.getMonth() && 
              createdDate.getFullYear() === now.getFullYear()) {
            newThisMonth++;
          }
        }
      });
      
      const specializations = Object.entries(specCount).map(([name, count]) => ({ name, count }));
      const avgExperience = total > 0 ? (totalExperience / total).toFixed(1) : 0;
      const avgFee = total > 0 ? Math.round(totalFee / total) : 0;
      
      setStats({ total, specializations, avgExperience, avgFee, newThisMonth });
      
    } catch (error) {
      console.error("Error fetching doctors:", error);
      showNotification('danger', 'Failed to fetch doctors. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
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
  const filteredDoctors = doctors.filter((doc) => {
    if (!doc) return false;
    
    const matchesSearch = 
      (doc.fullName?.toLowerCase() || '').includes(search.toLowerCase()) ||
      (doc.email?.toLowerCase() || '').includes(search.toLowerCase()) ||
      (doc.specialization?.toLowerCase() || '').includes(search.toLowerCase()) ||
      (doc.phone?.toString() || '').includes(search) ||
      (doc.doctorId?.toString() || '').includes(search);

    const matchesSpecialization = selectedSpecialization === "ALL" || 
      doc.specialization === selectedSpecialization;

    return matchesSearch && matchesSpecialization;
  });

  // Sort doctors
  const sortedDoctors = [...filteredDoctors].sort((a, b) => {
    let aValue = a[sortBy];
    let bValue = b[sortBy];

    if (sortBy === "fullName") {
      aValue = a.fullName?.toLowerCase() || "";
      bValue = b.fullName?.toLowerCase() || "";
    } else if (sortBy === "experienceYears") {
      aValue = parseInt(a.experienceYears) || 0;
      bValue = parseInt(b.experienceYears) || 0;
    } else if (sortBy === "consultationFee") {
      aValue = parseInt(a.consultationFee) || 0;
      bValue = parseInt(b.consultationFee) || 0;
    }

    if (aValue < bValue) return sortOrder === "asc" ? -1 : 1;
    if (aValue > bValue) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  // ================= PAGINATION =================
  const totalPages = Math.ceil(sortedDoctors.length / pageSize);
  const indexOfLast = currentPage * pageSize;
  const indexOfFirst = indexOfLast - pageSize;
  const currentDoctors = sortedDoctors.slice(indexOfFirst, indexOfLast);

  // Get unique specializations for filter
  const specializations = [...new Set(doctors.map(doc => doc.specialization).filter(Boolean))];

  // ================= FORM VALIDATION =================
  const validateForm = () => {
    const errors = {};

    if (!form.fullName?.trim()) errors.fullName = "Full name is required";
    
    if (!form.email?.trim()) errors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errors.email = "Invalid email format";
    }
    
    if (!editingDoctor && !form.password?.trim()) {
      errors.password = "Password is required";
    } else if (!editingDoctor && form.password.length < 6) {
      errors.password = "Password must be at least 6 characters";
    }
    
    if (!form.phone?.trim()) errors.phone = "Phone number is required";
    else if (!/^[0-9]{10}$/.test(form.phone)) {
      errors.phone = "Phone must be 10 digits";
    }
    
    if (!form.specialization?.trim()) errors.specialization = "Specialization is required";
    if (!form.experienceYears) errors.experienceYears = "Experience is required";
    if (!form.consultationFee) errors.consultationFee = "Consultation fee is required";

    return errors;
  };

  // ================= HANDLE INPUT =================
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    
    // Clear error for this field
    if (formErrors[name]) {
      setFormErrors({ ...formErrors, [name]: null });
    }
  };

  // ================= OPEN ADD MODAL =================
  const openAddModal = () => {
    setEditingDoctor(null);
    setForm(emptyForm);
    setFormErrors({});
    setShowModal(true);
  };

  // ================= OPEN EDIT MODAL =================
  const openEditModal = (doctor) => {
    setEditingDoctor(doctor);
    setForm({
      fullName: doctor.fullName || "",
      email: doctor.email || "",
      password: "", // Don't populate password for security
      phone: doctor.phone || "",
      specialization: doctor.specialization || "",
      experienceYears: doctor.experienceYears || "",
      consultationFee: doctor.consultationFee || "",
      qualification: doctor.qualification || "",
      availableDays: doctor.availableDays || "",
      availableTime: doctor.availableTime || "",
      bio: doctor.bio || "",
    });
    setFormErrors({});
    setShowModal(true);
  };

  // ================= CREATE DOCTOR =================
  const createDoctor = async (doctorData) => {
    try {
      setActionLoading(true);
      
      // Try different endpoints
      let response;
      try {
        response = await API.post("/doctors", doctorData, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } catch (error) {
        if (error.response?.status === 404) {
          response = await API.post("/admin/doctors", doctorData, {
            headers: { Authorization: `Bearer ${token}` }
          });
        } else {
          throw error;
        }
      }
      
      if (response.data) {
        showNotification('success', 'Doctor created successfully!');
        fetchDoctors();
        setShowModal(false);
      }
    } catch (error) {
      console.error("Error creating doctor:", error);
      showNotification('danger', error.response?.data?.message || 'Failed to create doctor');
    } finally {
      setActionLoading(false);
    }
  };

  // ================= UPDATE DOCTOR =================
  const updateDoctor = async (doctorId, doctorData) => {
    try {
      setActionLoading(true);
      
      // Try different endpoints
      let response;
      try {
        response = await API.put(`/doctors/${doctorId}`, doctorData, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } catch (error) {
        if (error.response?.status === 404) {
          response = await API.put(`/admin/doctors/${doctorId}`, doctorData, {
            headers: { Authorization: `Bearer ${token}` }
          });
        } else {
          throw error;
        }
      }
      
      if (response.data) {
        showNotification('success', 'Doctor updated successfully!');
        fetchDoctors();
        setShowModal(false);
      }
    } catch (error) {
      console.error("Error updating doctor:", error);
      showNotification('danger', error.response?.data?.message || 'Failed to update doctor');
    } finally {
      setActionLoading(false);
    }
  };

  // ================= DELETE DOCTOR =================
  const handleDelete = async (doctorId, doctorName) => {
    if (!window.confirm(`Are you sure you want to delete doctor "${doctorName}"? This action CANNOT be undone!`)) {
      return;
    }

    try {
      setActionLoading(true);
      
      // Try different endpoints
      let response;
      try {
        response = await API.delete(`/doctors/${doctorId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } catch (error) {
        if (error.response?.status === 404) {
          response = await API.delete(`/admin/doctors/${doctorId}`, {
            headers: { Authorization: `Bearer ${token}` }
          });
        } else {
          throw error;
        }
      }
      
      if (response.data) {
        showNotification('success', 'Doctor deleted successfully!');
        fetchDoctors();
      }
    } catch (error) {
      console.error("Error deleting doctor:", error);
      showNotification('danger', error.response?.data?.message || 'Failed to delete doctor');
    } finally {
      setActionLoading(false);
    }
  };

  // ================= HANDLE SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    if (editingDoctor) {
      // Update existing doctor - don't send password
      const { password, ...updateData } = form;
      await updateDoctor(editingDoctor.doctorId || editingDoctor.id, updateData);
    } else {
      // Create new doctor
      await createDoctor(form);
    }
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
            <p className="mt-3 text-muted">Loading doctors data...</p>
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
               style={{ zIndex: 9999, minWidth: '300px' }}>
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
              <i className="bi bi-person-badge-fill me-2"></i>
              Doctor Management
            </h2>
            <p className="text-muted mb-0">
              <i className="bi bi-stethoscope me-2"></i>
              Admin Access: Full CRUD Operations
            </p>
          </div>
          
          <button className="btn btn-primary shadow-lg" 
                  style={{ borderRadius: '15px', padding: '12px 25px' }}
                  onClick={openAddModal}
                  disabled={actionLoading}>
            <i className="bi bi-plus-circle me-2"></i>
            Add New Doctor
          </button>
        </div>

        {/* Admin Access Badge */}
        <div className="alert alert-info border-0 mb-4 d-flex align-items-center" 
             style={{ borderRadius: '15px', background: 'linear-gradient(135deg, #e1f5fe, #b3e5fc)' }}>
          <i className="bi bi-shield-check fs-3 me-3 text-primary"></i>
          <div className="flex-grow-1">
            <strong>Admin Access Granted:</strong> You have full control to create, view, edit, and delete doctor records.
          </div>
          <span className="badge bg-primary rounded-pill px-3 py-2">
            <i className="bi bi-person-badge me-1"></i>
            ADMIN
          </span>
        </div>

        {/* Statistics Cards */}
        <div className="row g-3 mb-4">
          <div className="col-md-3">
            <div className="card border-0 shadow-sm" style={{ borderRadius: '20px' }}>
              <div className="card-body p-3">
                <div className="d-flex align-items-center">
                  <div className="bg-primary bg-opacity-10 p-3 rounded-3 me-3">
                    <i className="bi bi-people text-primary fs-4"></i>
                  </div>
                  <div>
                    <h6 className="text-muted mb-1">Total Doctors</h6>
                    <h3 className="fw-bold mb-0">{stats.total}</h3>
                    <small className="text-success">
                      <i className="bi bi-arrow-up me-1"></i>
                      +{stats.newThisMonth} this month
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
                  <div className="bg-info bg-opacity-10 p-3 rounded-3 me-3">
                    <i className="bi bi-stars text-info fs-4"></i>
                  </div>
                  <div>
                    <h6 className="text-muted mb-1">Specializations</h6>
                    <h3 className="fw-bold mb-0">{specializations.length}</h3>
                    <small className="text-info">Different fields</small>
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
                    <i className="bi bi-clock-history text-warning fs-4"></i>
                  </div>
                  <div>
                    <h6 className="text-muted mb-1">Avg Experience</h6>
                    <h3 className="fw-bold mb-0">{stats.avgExperience} yrs</h3>
                    <small className="text-warning">Years of practice</small>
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
                    <i className="bi bi-currency-rupee text-success fs-4"></i>
                  </div>
                  <div>
                    <h6 className="text-muted mb-1">Avg Consultation</h6>
                    <h3 className="fw-bold mb-0">₹{stats.avgFee}</h3>
                    <small className="text-success">Per appointment</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-4">
          <div className="input-group" style={{ borderRadius: '12px', overflow: 'hidden' }}>
            <span className="input-group-text bg-light border-0">
              <i className="bi bi-search"></i>
            </span>
            <input
              type="text"
              className="form-control border-0 bg-light"
              placeholder="Search by name, email, phone or specialization..."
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

        {/* Filters Row */}
        <div className="row g-3 mb-4">
          <div className="col-md-4">
            <select
              className="form-select bg-light border-0"
              style={{ borderRadius: '12px', height: '45px' }}
              value={selectedSpecialization}
              onChange={(e) => {
                setSelectedSpecialization(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="ALL">🔬 All Specializations</option>
              {specializations.map(spec => (
                <option key={spec} value={spec}>{spec}</option>
              ))}
            </select>
          </div>

          <div className="col-md-4">
            <select
              className="form-select bg-light border-0"
              style={{ borderRadius: '12px', height: '45px' }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="doctorId">🆔 Sort by ID</option>
              <option value="fullName">📝 Sort by Name</option>
              <option value="experienceYears">📊 Sort by Experience</option>
              <option value="consultationFee">💰 Sort by Fee</option>
            </select>
          </div>

          <div className="col-md-4">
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

        {/* Table */}
        <div className="card border-0 shadow-lg" style={{ borderRadius: '25px', overflow: 'hidden' }}>
          <div className="card-body p-4">
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="bg-light">
                  <tr>
                    <th>ID</th>
                    <th>Doctor Info</th>
                    <th>Specialization</th>
                    <th>Experience</th>
                    <th>Fee</th>
                    <th>Qualification</th>
                    <th>Availability</th>
                    <th className="text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {currentDoctors.length === 0 ? (
                    <tr>
                      <td colSpan="8" className="text-center py-5">
                        <i className="bi bi-inbox fs-1 text-muted d-block mb-3"></i>
                        <h5 className="text-muted">No doctors found</h5>
                        <p className="text-muted small">Try adjusting your search or add a new doctor</p>
                      </td>
                    </tr>
                  ) : (
                    currentDoctors.map((doctor) => (
                      <tr key={doctor.doctorId || doctor.id} className="doctor-row">
                        <td className="fw-bold">#{doctor.doctorId || doctor.id}</td>
                        <td>
                          <div className="d-flex align-items-center">
                            <div className="bg-primary bg-opacity-10 rounded-circle p-2 me-2">
                              <i className="bi bi-person-badge text-primary"></i>
                            </div>
                            <div>
                              <div className="fw-semibold">Dr. {doctor.fullName}</div>
                              <small className="text-muted">{doctor.email}</small>
                              <div className="mt-1">
                                <small className="text-muted">
                                  <i className="bi bi-telephone me-1"></i>
                                  {doctor.phone}
                                </small>
                              </div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill">
                            <i className="bi bi-stethoscope me-1"></i>
                            {doctor.specialization || "General"}
                          </span>
                        </td>
                        <td>
                          <div className="d-flex align-items-center">
                            <i className="bi bi-clock-history text-warning me-2"></i>
                            {doctor.experienceYears || 0} yrs
                          </div>
                        </td>
                        <td>
                          <span className="fw-bold text-success">
                            ₹{doctor.consultationFee || 0}
                          </span>
                        </td>
                        <td>
                          <span className="badge bg-secondary bg-opacity-10 text-secondary px-3 py-2 rounded-pill">
                            {doctor.qualification || "MBBS"}
                          </span>
                        </td>
                        <td>
                          <div>
                            <small className="d-block text-muted">
                              <i className="bi bi-calendar me-1"></i>
                              {doctor.availableDays || "Mon-Fri"}
                            </small>
                            <small className="text-muted">
                              <i className="bi bi-clock me-1"></i>
                              {doctor.availableTime || "9 AM - 5 PM"}
                            </small>
                          </div>
                        </td>
                        <td className="text-center">
                          <div className="d-flex gap-2 justify-content-center">
                            <button 
                              className="btn btn-warning btn-sm rounded-circle" 
                              title="Edit Doctor"
                              onClick={() => openEditModal(doctor)}
                              style={{ width: '35px', height: '35px' }}
                            >
                              <i className="bi bi-pencil"></i>
                            </button>
                            <button 
                              className="btn btn-danger btn-sm rounded-circle" 
                              title="Delete Doctor"
                              onClick={() => handleDelete(doctor.doctorId || doctor.id, doctor.fullName)}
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
              <div className="d-flex justify-content-between align-items-center mt-4 flex-wrap gap-3">
                <div className="text-muted small">
                  Showing {indexOfFirst + 1} to {Math.min(indexOfLast, sortedDoctors.length)} of {sortedDoctors.length} doctors
                </div>
                
                <nav>
                  <ul className="pagination pagination-md mb-0">
                    <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                      <button className="page-link" onClick={() => setCurrentPage(currentPage - 1)}>
                        <i className="bi bi-chevron-left"></i>
                      </button>
                    </li>
                    
                    {[...Array(totalPages)].map((_, index) => (
                      <li key={index} className={`page-item ${currentPage === index + 1 ? 'active' : ''}`}>
                        <button className="page-link" onClick={() => setCurrentPage(index + 1)}>
                          {index + 1}
                        </button>
                      </li>
                    ))}
                    
                    <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                      <button className="page-link" onClick={() => setCurrentPage(currentPage + 1)}>
                        <i className="bi bi-chevron-right"></i>
                      </button>
                    </li>
                  </ul>
                </nav>
              </div>
            )}
          </div>
        </div>

        {/* Add/Edit Modal */}
        {showModal && (
          <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-lg modal-dialog-centered">
              <div className="modal-content border-0" style={{ borderRadius: '25px' }}>
                
                <div className="modal-header bg-primary text-white border-0" style={{ borderRadius: '25px 25px 0 0' }}>
                  <h5 className="modal-title fw-bold">
                    <i className={`bi ${editingDoctor ? 'bi-pencil-square' : 'bi-person-plus'} me-2`}></i>
                    {editingDoctor ? 'Edit Doctor' : 'Add New Doctor'}
                  </h5>
                  <button
                    type="button"
                    className="btn-close btn-close-white"
                    onClick={() => setShowModal(false)}
                    disabled={actionLoading}
                  ></button>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="modal-body p-4">
                    
                    <div className="row g-3">
                      {/* Full Name */}
                      <div className="col-md-6">
                        <label className="form-label fw-semibold">Full Name *</label>
                        <input
                          type="text"
                          name="fullName"
                          className={`form-control ${formErrors.fullName ? 'is-invalid' : ''}`}
                          placeholder="Dr. John Smith"
                          value={form.fullName}
                          onChange={handleChange}
                          disabled={actionLoading}
                        />
                        {formErrors.fullName && (
                          <div className="invalid-feedback">{formErrors.fullName}</div>
                        )}
                      </div>

                      {/* Email */}
                      <div className="col-md-6">
                        <label className="form-label fw-semibold">Email *</label>
                        <input
                          type="email"
                          name="email"
                          className={`form-control ${formErrors.email ? 'is-invalid' : ''}`}
                          placeholder="doctor@example.com"
                          value={form.email}
                          onChange={handleChange}
                          disabled={actionLoading}
                        />
                        {formErrors.email && (
                          <div className="invalid-feedback">{formErrors.email}</div>
                        )}
                      </div>

                      {/* Password (only for new) */}
                      {!editingDoctor && (
                        <div className="col-md-6">
                          <label className="form-label fw-semibold">Password *</label>
                          <input
                            type="password"
                            name="password"
                            className={`form-control ${formErrors.password ? 'is-invalid' : ''}`}
                            placeholder="Enter password"
                            value={form.password}
                            onChange={handleChange}
                            disabled={actionLoading}
                          />
                          {formErrors.password && (
                            <div className="invalid-feedback">{formErrors.password}</div>
                          )}
                        </div>
                      )}

                      {/* Phone */}
                      <div className="col-md-6">
                        <label className="form-label fw-semibold">Phone *</label>
                        <input
                          type="text"
                          name="phone"
                          className={`form-control ${formErrors.phone ? 'is-invalid' : ''}`}
                          placeholder="9876543210"
                          value={form.phone}
                          onChange={(e) => {
                            const value = e.target.value.replace(/[^0-9]/g, '');
                            handleChange({ target: { name: 'phone', value } });
                          }}
                          maxLength="10"
                          disabled={actionLoading}
                        />
                        {formErrors.phone && (
                          <div className="invalid-feedback">{formErrors.phone}</div>
                        )}
                      </div>

                      {/* Specialization */}
                      <div className="col-md-6">
                        <label className="form-label fw-semibold">Specialization *</label>
                        <input
                          type="text"
                          name="specialization"
                          className={`form-control ${formErrors.specialization ? 'is-invalid' : ''}`}
                          placeholder="Cardiologist"
                          value={form.specialization}
                          onChange={handleChange}
                          disabled={actionLoading}
                        />
                        {formErrors.specialization && (
                          <div className="invalid-feedback">{formErrors.specialization}</div>
                        )}
                      </div>

                      {/* Qualification */}
                      <div className="col-md-6">
                        <label className="form-label fw-semibold">Qualification</label>
                        <input
                          type="text"
                          name="qualification"
                          className="form-control"
                          placeholder="MD, DM Cardiology"
                          value={form.qualification}
                          onChange={handleChange}
                          disabled={actionLoading}
                        />
                      </div>

                      {/* Experience */}
                      <div className="col-md-4">
                        <label className="form-label fw-semibold">Experience (Years) *</label>
                        <input
                          type="number"
                          name="experienceYears"
                          className={`form-control ${formErrors.experienceYears ? 'is-invalid' : ''}`}
                          placeholder="5"
                          value={form.experienceYears}
                          onChange={handleChange}
                          min="0"
                          disabled={actionLoading}
                        />
                        {formErrors.experienceYears && (
                          <div className="invalid-feedback">{formErrors.experienceYears}</div>
                        )}
                      </div>

                      {/* Consultation Fee */}
                      <div className="col-md-4">
                        <label className="form-label fw-semibold">Consultation Fee (₹) *</label>
                        <input
                          type="number"
                          name="consultationFee"
                          className={`form-control ${formErrors.consultationFee ? 'is-invalid' : ''}`}
                          placeholder="500"
                          value={form.consultationFee}
                          onChange={handleChange}
                          min="0"
                          disabled={actionLoading}
                        />
                        {formErrors.consultationFee && (
                          <div className="invalid-feedback">{formErrors.consultationFee}</div>
                        )}
                      </div>

                      {/* Available Days */}
                      <div className="col-md-4">
                        <label className="form-label fw-semibold">Available Days</label>
                        <input
                          type="text"
                          name="availableDays"
                          className="form-control"
                          placeholder="Mon-Fri"
                          value={form.availableDays}
                          onChange={handleChange}
                          disabled={actionLoading}
                        />
                      </div>

                      {/* Available Time */}
                      <div className="col-md-6">
                        <label className="form-label fw-semibold">Available Time</label>
                        <input
                          type="text"
                          name="availableTime"
                          className="form-control"
                          placeholder="9 AM - 5 PM"
                          value={form.availableTime}
                          onChange={handleChange}
                          disabled={actionLoading}
                        />
                      </div>

                      {/* Bio */}
                      <div className="col-12">
                        <label className="form-label fw-semibold">Bio / Description</label>
                        <textarea
                          name="bio"
                          className="form-control"
                          rows="3"
                          placeholder="Enter doctor's bio, expertise, and other details..."
                          value={form.bio}
                          onChange={handleChange}
                          disabled={actionLoading}
                        ></textarea>
                      </div>
                    </div>

                  </div>

                  <div className="modal-footer border-0 p-4">
                    <button
                      type="button"
                      className="btn btn-light rounded-pill px-4"
                      onClick={() => setShowModal(false)}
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
                          <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                          {editingDoctor ? 'Updating...' : 'Creating...'}
                        </>
                      ) : (
                        <>
                          <i className={`bi ${editingDoctor ? 'bi-check-circle' : 'bi-person-plus'} me-2`}></i>
                          {editingDoctor ? 'Update Doctor' : 'Create Doctor'}
                        </>
                      )}
                    </button>
                  </div>
                </form>

              </div>
            </div>
          </div>
        )}

        <style jsx>{`
          .doctor-row {
            transition: all 0.3s ease;
          }
          .doctor-row:hover {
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
          .bg-primary.bg-opacity-10 { background-color: rgba(13, 110, 253, 0.1) !important; }
          .bg-info.bg-opacity-10 { background-color: rgba(13, 202, 240, 0.1) !important; }
          .bg-warning.bg-opacity-10 { background-color: rgba(255, 193, 7, 0.1) !important; }
          .bg-success.bg-opacity-10 { background-color: rgba(25, 135, 84, 0.1) !important; }
        `}</style>

      </div>
    </DashboardLayout>
  );
}
