// import { useEffect, useState } from "react";
// import API from "../../api/api";
// import DashboardLayout from "../../layout/DashboardLayout";

// export default function PatientManagement() {

//   const role = localStorage.getItem("role");

//   const [patients, setPatients] = useState([]);
//   const [search, setSearch] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);
//   const patientsPerPage = 5;

//   const [showModal, setShowModal] = useState(false);
//   const [editingPatient, setEditingPatient] = useState(null);

//   const emptyForm = {
//     fullName: "",
//     email: "",
//     password: "",
//     phone: "",
//     address: "",
//     dateOfBirth: "",
//     gender: "",
//   };

//   const [form, setForm] = useState(emptyForm);

//   // ================= FETCH =================
//   const fetchPatients = async () => {
//     const res = await API.get("/patients");
//     setPatients(res.data.data);
//   };

//   useEffect(() => {
//     fetchPatients();
//   }, []);

//   // ================= SEARCH =================
//   const filteredPatients = patients.filter((p) =>
//     p.address?.toLowerCase().includes(search.toLowerCase()) ||
//     p.gender?.toLowerCase().includes(search.toLowerCase())
//   );

//   // ================= PAGINATION =================
//   const indexOfLast = currentPage * patientsPerPage;
//   const indexOfFirst = indexOfLast - patientsPerPage;
//   const currentPatients = filteredPatients.slice(indexOfFirst, indexOfLast);
//   const totalPages = Math.ceil(filteredPatients.length / patientsPerPage);

//   // ================= HANDLERS =================
//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const openAddModal = () => {
//     setEditingPatient(null);
//     setForm(emptyForm);
//     setShowModal(true);
//   };

//   const openEditModal = (patient) => {
//     setEditingPatient(patient);
//     setForm({
//       ...emptyForm,
//       address: patient.address || "",
//       dateOfBirth: patient.dateOfBirth || "",
//       gender: patient.gender || "",
//     });
//     setShowModal(true);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (editingPatient) {
//       await API.put(`/patients/${editingPatient.patientId}`, {
//         address: form.address,
//         dateOfBirth: form.dateOfBirth,
//         gender: form.gender,
//       });
//     } else {
//       await API.post("/patients", form);
//     }

//     setShowModal(false);
//     fetchPatients();
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete this patient?")) return;
//     await API.delete(`/patients/${id}`);
//     fetchPatients();
//   };

//   return (
//     <DashboardLayout role={role}>
//       <div className="container-fluid">

//         {/* HEADER */}
//         <div className="card shadow-sm p-4 mb-4">
//           <div className="d-flex justify-content-between align-items-center">
//             <h3 className="fw-bold text-primary">Patient Management</h3>

//             <button className="btn btn-success" onClick={openAddModal}>
//               <i className="bi bi-plus-lg"></i> Add Patient
//             </button>
//           </div>

//           {/* SEARCH BAR */}
//           <div className="mt-3">
//             <input
//               type="text"
//               placeholder="Search by address or gender..."
//               className="form-control"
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
//                   <th>Address</th>
//                   <th>DOB</th>
//                   <th>Gender</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {currentPatients.map((p) => (
//                   <tr key={p.patientId}>
//                     <td className="fw-bold">{p.patientId}</td>
//                     <td>{p.address}</td>
//                     <td>{p.dateOfBirth}</td>
//                     <td>
//                       <span className={`badge ${
//                         p.gender === "MALE"
//                           ? "bg-primary"
//                           : p.gender === "FEMALE"
//                           ? "bg-danger"
//                           : "bg-secondary"
//                       }`}>
//                         {p.gender}
//                       </span>
//                     </td>
//                     <td>
//                       <button
//                         className="btn btn-warning btn-sm me-2"
//                         onClick={() => openEditModal(p)}
//                       >
//                         Edit
//                       </button>
//                       <button
//                         className="btn btn-danger btn-sm"
//                         onClick={() => handleDelete(p.patientId)}
//                       >
//                         Delete
//                       </button>
//                     </td>
//                   </tr>
//                 ))}

//                 {currentPatients.length === 0 && (
//                   <tr>
//                     <td colSpan="5" className="text-center text-muted">
//                       No patients found
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>

//           {/* PAGINATION */}
//           <div className="card-footer d-flex justify-content-center">
//             <nav>
//               <ul className="pagination mb-0">
//                 {[...Array(totalPages)].map((_, index) => (
//                   <li
//                     key={index}
//                     className={`page-item ${
//                       currentPage === index + 1 ? "active" : ""
//                     }`}
//                   >
//                     <button
//                       className="page-link"
//                       onClick={() => setCurrentPage(index + 1)}
//                     >
//                       {index + 1}
//                     </button>
//                   </li>
//                 ))}
//               </ul>
//             </nav>
//           </div>
//         </div>

//         {/* MODAL */}
//         {showModal && (
//           <div className="modal fade show d-block">
//             <div className="modal-dialog">
//               <div className="modal-content shadow-lg">

//                 <div className="modal-header bg-primary text-white">
//                   <h5 className="modal-title">
//                     {editingPatient ? "Edit Patient" : "Add Patient"}
//                   </h5>
//                   <button
//                     className="btn-close btn-close-white"
//                     onClick={() => setShowModal(false)}
//                   ></button>
//                 </div>

//                 <form onSubmit={handleSubmit}>
//                   <div className="modal-body">

//                     {!editingPatient && (
//                       <>
//                         <input
//                           type="text"
//                           name="fullName"
//                           placeholder="Full Name"
//                           className="form-control mb-2"
//                           value={form.fullName}
//                           onChange={handleChange}
//                           required
//                         />
//                         <input
//                           type="email"
//                           name="email"
//                           placeholder="Email"
//                           className="form-control mb-2"
//                           value={form.email}
//                           onChange={handleChange}
//                           required
//                         />
//                         <input
//                           type="password"
//                           name="password"
//                           placeholder="Password"
//                           className="form-control mb-2"
//                           value={form.password}
//                           onChange={handleChange}
//                           required
//                         />
//                         <input
//                           type="text"
//                           name="phone"
//                           placeholder="Phone"
//                           className="form-control mb-2"
//                           value={form.phone}
//                           onChange={handleChange}
//                           required
//                         />
//                       </>
//                     )}

//                     <input
//                       type="text"
//                       name="address"
//                       placeholder="Address"
//                       className="form-control mb-2"
//                       value={form.address}
//                       onChange={handleChange}
//                     />

//                     <input
//                       type="date"
//                       name="dateOfBirth"
//                       className="form-control mb-2"
//                       value={form.dateOfBirth}
//                       onChange={handleChange}
//                     />

//                     <select
//                       name="gender"
//                       className="form-control"
//                       value={form.gender}
//                       onChange={handleChange}
//                     >
//                       <option value="">Select Gender</option>
//                       <option value="MALE">Male</option>
//                       <option value="FEMALE">Female</option>
//                       <option value="OTHER">Other</option>
//                     </select>

//                   </div>

//                   <div className="modal-footer">
//                     <button
//                       type="button"
//                       className="btn btn-secondary"
//                       onClick={() => setShowModal(false)}
//                     >
//                       Cancel
//                     </button>
//                     <button type="submit" className="btn btn-success">
//                       {editingPatient ? "Update" : "Create"}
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

export default function PatientManagement() {
  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");
  
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedGender, setSelectedGender] = useState("ALL");
  const [sortBy, setSortBy] = useState("patientId");
  const [sortOrder, setSortOrder] = useState("asc");
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  
  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [editingPatient, setEditingPatient] = useState(null);
  const [formErrors, setFormErrors] = useState({});
  const [actionLoading, setActionLoading] = useState(false);
  const [notification, setNotification] = useState({ show: false, type: '', message: '' });

  // Statistics
  const [stats, setStats] = useState({
    total: 0,
    male: 0,
    female: 0,
    other: 0,
    newThisMonth: 0
  });

  const emptyForm = {
    fullName: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    dateOfBirth: "",
    gender: "",
    bloodGroup: "",
    emergencyContact: "",
    medicalHistory: ""
  };

  const [form, setForm] = useState(emptyForm);

  // ================= FETCH PATIENTS =================
  const fetchPatients = async () => {
    try {
      setLoading(true);
      // Try different possible endpoints
      let response;
      try {
        // First try the admin endpoint
        response = await API.get("/admin/patients", {
          headers: { Authorization: `Bearer ${token}` }
        });
      } catch (error) {
        if (error.response?.status === 404 || error.response?.status === 500) {
          // If admin endpoint fails, try the general patients endpoint
          response = await API.get("/patients", {
            headers: { Authorization: `Bearer ${token}` }
          });
        } else {
          throw error;
        }
      }
      
      // Handle different response structures
      const patientsData = response.data.data || response.data || [];
      setPatients(patientsData);
      
      // Calculate statistics
      const total = patientsData.length;
      const male = patientsData.filter(p => p.gender === "MALE").length;
      const female = patientsData.filter(p => p.gender === "FEMALE").length;
      const other = patientsData.filter(p => p.gender === "OTHER").length;
      
      // Calculate new this month (if createdAt exists)
      const newThisMonth = patientsData.filter(p => {
        if (!p.createdAt) return false;
        const createdDate = new Date(p.createdAt);
        const now = new Date();
        return createdDate.getMonth() === now.getMonth() && 
               createdDate.getFullYear() === now.getFullYear();
      }).length;
      
      setStats({ total, male, female, other, newThisMonth });
      
    } catch (error) {
      console.error("Error fetching patients:", error);
      showNotification('danger', 'Failed to fetch patients. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  // ================= NOTIFICATION =================
  const showNotification = (type, message) => {
    setNotification({ show: true, type, message });
    setTimeout(() => {
      setNotification({ show: false, type: '', message: '' });
    }, 3000);
  };

  // ================= FILTER, SORT, SEARCH =================
  const filteredPatients = patients.filter((p) => {
    if (!p) return false;
    const matchesSearch = 
      (p.fullName?.toLowerCase() || '').includes(search.toLowerCase()) ||
      (p.email?.toLowerCase() || '').includes(search.toLowerCase()) ||
      (p.phone?.toString() || '').includes(search) ||
      (p.address?.toLowerCase() || '').includes(search.toLowerCase()) ||
      (p.patientId?.toString() || '').includes(search);

    const matchesGender = selectedGender === "ALL" || p.gender === selectedGender;

    return matchesSearch && matchesGender;
  });

  // Sort patients
  const sortedPatients = [...filteredPatients].sort((a, b) => {
    let aValue = a[sortBy];
    let bValue = b[sortBy];

    if (sortBy === "fullName") {
      aValue = a.fullName?.toLowerCase() || "";
      bValue = b.fullName?.toLowerCase() || "";
    } else if (sortBy === "dateOfBirth") {
      aValue = new Date(a.dateOfBirth || 0);
      bValue = new Date(b.dateOfBirth || 0);
    }

    if (aValue < bValue) return sortOrder === "asc" ? -1 : 1;
    if (aValue > bValue) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  // ================= PAGINATION =================
  const totalPages = Math.ceil(sortedPatients.length / pageSize);
  const indexOfLast = currentPage * pageSize;
  const indexOfFirst = indexOfLast - pageSize;
  const currentPatients = sortedPatients.slice(indexOfFirst, indexOfLast);

  // ================= FORM VALIDATION =================
  const validateForm = () => {
    const errors = {};

    if (!form.fullName?.trim()) errors.fullName = "Full name is required";
    
    if (!form.email?.trim()) errors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errors.email = "Invalid email format";
    }
    
    if (!editingPatient && !form.password?.trim()) {
      errors.password = "Password is required";
    } else if (!editingPatient && form.password.length < 6) {
      errors.password = "Password must be at least 6 characters";
    }
    
    if (!form.phone?.trim()) errors.phone = "Phone number is required";
    else if (!/^[0-9]{10}$/.test(form.phone)) {
      errors.phone = "Phone must be 10 digits";
    }
    
    if (!form.address?.trim()) errors.address = "Address is required";
    if (!form.dateOfBirth) errors.dateOfBirth = "Date of birth is required";
    if (!form.gender) errors.gender = "Gender is required";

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
    setEditingPatient(null);
    setForm(emptyForm);
    setFormErrors({});
    setShowModal(true);
  };

  // ================= OPEN EDIT MODAL =================
  const openEditModal = (patient) => {
    setEditingPatient(patient);
    setForm({
      fullName: patient.fullName || "",
      email: patient.email || "",
      password: "",
      phone: patient.phone || "",
      address: patient.address || "",
      dateOfBirth: patient.dateOfBirth || "",
      gender: patient.gender || "",
      bloodGroup: patient.bloodGroup || "",
      emergencyContact: patient.emergencyContact || "",
      medicalHistory: patient.medicalHistory || ""
    });
    setFormErrors({});
    setShowModal(true);
  };

  // ================= CREATE PATIENT =================
  const createPatient = async (patientData) => {
    try {
      setActionLoading(true);
      // Try different endpoints
      let response;
      try {
        response = await API.post("/admin/patients", patientData, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } catch (error) {
        if (error.response?.status === 404 || error.response?.status === 500) {
          response = await API.post("/patients", patientData, {
            headers: { Authorization: `Bearer ${token}` }
          });
        } else {
          throw error;
        }
      }
      
      if (response.data) {
        showNotification('success', 'Patient created successfully!');
        fetchPatients();
        setShowModal(false);
      }
    } catch (error) {
      console.error("Error creating patient:", error);
      showNotification('danger', error.response?.data?.message || 'Failed to create patient');
    } finally {
      setActionLoading(false);
    }
  };

  // ================= UPDATE PATIENT =================
  const updatePatient = async (patientId, patientData) => {
    try {
      setActionLoading(true);
      // Try different endpoints
      let response;
      try {
        response = await API.put(`/admin/patients/${patientId}`, patientData, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } catch (error) {
        if (error.response?.status === 404 || error.response?.status === 500) {
          response = await API.put(`/patients/${patientId}`, patientData, {
            headers: { Authorization: `Bearer ${token}` }
          });
        } else {
          throw error;
        }
      }
      
      if (response.data) {
        showNotification('success', 'Patient updated successfully!');
        fetchPatients();
        setShowModal(false);
      }
    } catch (error) {
      console.error("Error updating patient:", error);
      showNotification('danger', error.response?.data?.message || 'Failed to update patient');
    } finally {
      setActionLoading(false);
    }
  };

  // ================= DELETE PATIENT =================
  const handleDelete = async (patientId, patientName) => {
    if (!window.confirm(`Are you sure you want to delete patient "${patientName}"? This action CANNOT be undone!`)) {
      return;
    }

    try {
      setActionLoading(true);
      // Try different endpoints
      let response;
      try {
        response = await API.delete(`/admin/patients/${patientId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } catch (error) {
        if (error.response?.status === 404 || error.response?.status === 500) {
          response = await API.delete(`/patients/${patientId}`, {
            headers: { Authorization: `Bearer ${token}` }
          });
        } else {
          throw error;
        }
      }
      
      if (response.data) {
        showNotification('success', 'Patient deleted successfully!');
        fetchPatients();
      }
    } catch (error) {
      console.error("Error deleting patient:", error);
      showNotification('danger', error.response?.data?.message || 'Failed to delete patient');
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

    if (editingPatient) {
      // Update existing patient - don't send password
      const { password, ...updateData } = form;
      await updatePatient(editingPatient.patientId, updateData);
    } else {
      // Create new patient
      await createPatient(form);
    }
  };

  // ================= CALCULATE AGE =================
  const calculateAge = (dob) => {
    if (!dob) return "N/A";
    try {
      const birthDate = new Date(dob);
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const m = today.getMonth() - birthDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }
      return age;
    } catch {
      return "N/A";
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
            <p className="mt-3 text-muted">Loading patients data...</p>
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
              <i className="bi bi-people-fill me-2"></i>
              Patient Management
            </h2>
            <p className="text-muted mb-0">
              <i className="bi bi-heart-pulse me-2"></i>
              Admin Access: Full CRUD Operations
            </p>
          </div>
          
          <button className="btn btn-primary shadow-lg" 
                  style={{ borderRadius: '15px', padding: '12px 25px' }}
                  onClick={openAddModal}
                  disabled={actionLoading}>
            <i className="bi bi-plus-circle me-2"></i>
            Add New Patient
          </button>
        </div>

        {/* Admin Access Badge */}
        <div className="alert alert-info border-0 mb-4 d-flex align-items-center" 
             style={{ borderRadius: '15px', background: 'linear-gradient(135deg, #e1f5fe, #b3e5fc)' }}>
          <i className="bi bi-shield-check fs-3 me-3 text-primary"></i>
          <div className="flex-grow-1">
            <strong>Admin Access Granted:</strong> You have full control to create, view, edit, and delete patient records.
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
                    <h6 className="text-muted mb-1">Total Patients</h6>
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
                    <i className="bi bi-gender-male text-info fs-4"></i>
                  </div>
                  <div>
                    <h6 className="text-muted mb-1">Male</h6>
                    <h3 className="fw-bold mb-0">{stats.male}</h3>
                    <small className="text-info">{stats.total > 0 ? ((stats.male/stats.total)*100).toFixed(1) : 0}%</small>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card border-0 shadow-sm" style={{ borderRadius: '20px' }}>
              <div className="card-body p-3">
                <div className="d-flex align-items-center">
                  <div className="bg-danger bg-opacity-10 p-3 rounded-3 me-3">
                    <i className="bi bi-gender-female text-danger fs-4"></i>
                  </div>
                  <div>
                    <h6 className="text-muted mb-1">Female</h6>
                    <h3 className="fw-bold mb-0">{stats.female}</h3>
                    <small className="text-danger">{stats.total > 0 ? ((stats.female/stats.total)*100).toFixed(1) : 0}%</small>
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
                    <i className="bi bi-gender-ambiguous text-warning fs-4"></i>
                  </div>
                  <div>
                    <h6 className="text-muted mb-1">Other</h6>
                    <h3 className="fw-bold mb-0">{stats.other}</h3>
                    <small className="text-warning">{stats.total > 0 ? ((stats.other/stats.total)*100).toFixed(1) : 0}%</small>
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
              placeholder="Search by name, email, phone, address or ID..."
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
              value={selectedGender}
              onChange={(e) => {
                setSelectedGender(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="ALL">🎭 All Genders</option>
              <option value="MALE">👨 Male</option>
              <option value="FEMALE">👩 Female</option>
              <option value="OTHER">👤 Other</option>
            </select>
          </div>

          <div className="col-md-4">
            <select
              className="form-select bg-light border-0"
              style={{ borderRadius: '12px', height: '45px' }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="patientId">🆔 Sort by ID</option>
              <option value="fullName">📝 Sort by Name</option>
              <option value="dateOfBirth">📅 Sort by DOB</option>
              <option value="gender">⚥ Sort by Gender</option>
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
                    <th>Patient Info</th>
                    <th>Contact</th>
                    <th>Address</th>
                    <th>DOB & Age</th>
                    <th>Gender</th>
                    <th>Blood Group</th>
                    <th className="text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {currentPatients.length === 0 ? (
                    <tr>
                      <td colSpan="8" className="text-center py-5">
                        <i className="bi bi-inbox fs-1 text-muted d-block mb-3"></i>
                        <h5 className="text-muted">No patients found</h5>
                        <p className="text-muted small">Try adjusting your search or add a new patient</p>
                      </td>
                    </tr>
                  ) : (
                    currentPatients.map((patient) => (
                      <tr key={patient.patientId || patient.id} className="patient-row">
                        <td className="fw-bold">#{patient.patientId || patient.id}</td>
                        <td>
                          <div className="d-flex align-items-center">
                            <div className={`rounded-circle bg-${patient.gender === "MALE" ? "info" : patient.gender === "FEMALE" ? "danger" : "warning"} bg-opacity-10 p-2 me-2`}>
                              <i className={`bi bi-person text-${patient.gender === "MALE" ? "info" : patient.gender === "FEMALE" ? "danger" : "warning"}`}></i>
                            </div>
                            <div>
                              <div className="fw-semibold">{patient.fullName}</div>
                              <small className="text-muted">ID: {patient.patientId || patient.id}</small>
                            </div>
                          </div>
                        </td>
                        <td>
                          <div>
                            <div><i className="bi bi-envelope me-1 text-muted small"></i> {patient.email}</div>
                            <small className="text-muted"><i className="bi bi-telephone me-1"></i> {patient.phone}</small>
                          </div>
                        </td>
                        <td>
                          <span className="text-muted small">{patient.address || "N/A"}</span>
                        </td>
                        <td>
                          <div>
                            <div>{patient.dateOfBirth || "N/A"}</div>
                            <small className="text-muted">Age: {calculateAge(patient.dateOfBirth)}</small>
                          </div>
                        </td>
                        <td>
                          <span className={`badge bg-${patient.gender === "MALE" ? "info" : patient.gender === "FEMALE" ? "danger" : "warning"} bg-opacity-10 text-${patient.gender === "MALE" ? "info" : patient.gender === "FEMALE" ? "danger" : "warning"} px-3 py-2 rounded-pill`}>
                            <i className={`bi bi-${patient.gender === "MALE" ? "gender-male" : patient.gender === "FEMALE" ? "gender-female" : "gender-ambiguous"} me-1`}></i>
                            {patient.gender}
                          </span>
                        </td>
                        <td>
                          <span className="badge bg-secondary bg-opacity-10 text-secondary px-3 py-2 rounded-pill">
                            {patient.bloodGroup || "N/A"}
                          </span>
                        </td>
                        <td className="text-center">
                          <div className="d-flex gap-2 justify-content-center">
                            <button 
                              className="btn btn-info btn-sm rounded-circle" 
                              title="Edit Patient"
                              onClick={() => openEditModal(patient)}
                              style={{ width: '35px', height: '35px' }}
                            >
                              <i className="bi bi-pencil"></i>
                            </button>
                            <button 
                              className="btn btn-danger btn-sm rounded-circle" 
                              title="Delete Patient"
                              onClick={() => handleDelete(patient.patientId || patient.id, patient.fullName)}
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
                  Showing {indexOfFirst + 1} to {Math.min(indexOfLast, sortedPatients.length)} of {sortedPatients.length} patients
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
                    <i className={`bi ${editingPatient ? 'bi-pencil-square' : 'bi-person-plus'} me-2`}></i>
                    {editingPatient ? 'Edit Patient' : 'Add New Patient'}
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
                    
                    {!editingPatient ? (
                      <>
                        <div className="row g-3">
                          <div className="col-md-6">
                            <label className="form-label fw-semibold">Full Name *</label>
                            <input
                              type="text"
                              name="fullName"
                              className={`form-control ${formErrors.fullName ? 'is-invalid' : ''}`}
                              value={form.fullName}
                              onChange={handleChange}
                              disabled={actionLoading}
                            />
                            {formErrors.fullName && (
                              <div className="invalid-feedback">{formErrors.fullName}</div>
                            )}
                          </div>

                          <div className="col-md-6">
                            <label className="form-label fw-semibold">Email *</label>
                            <input
                              type="email"
                              name="email"
                              className={`form-control ${formErrors.email ? 'is-invalid' : ''}`}
                              value={form.email}
                              onChange={handleChange}
                              disabled={actionLoading}
                            />
                            {formErrors.email && (
                              <div className="invalid-feedback">{formErrors.email}</div>
                            )}
                          </div>

                          <div className="col-md-6">
                            <label className="form-label fw-semibold">Password *</label>
                            <input
                              type="password"
                              name="password"
                              className={`form-control ${formErrors.password ? 'is-invalid' : ''}`}
                              value={form.password}
                              onChange={handleChange}
                              disabled={actionLoading}
                            />
                            {formErrors.password && (
                              <div className="invalid-feedback">{formErrors.password}</div>
                            )}
                          </div>

                          <div className="col-md-6">
                            <label className="form-label fw-semibold">Phone *</label>
                            <input
                              type="text"
                              name="phone"
                              className={`form-control ${formErrors.phone ? 'is-invalid' : ''}`}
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
                        </div>
                        <hr className="my-4" />
                      </>
                    ) : null}

                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label fw-semibold">Address *</label>
                        <input
                          type="text"
                          name="address"
                          className={`form-control ${formErrors.address ? 'is-invalid' : ''}`}
                          value={form.address}
                          onChange={handleChange}
                          disabled={actionLoading}
                        />
                        {formErrors.address && (
                          <div className="invalid-feedback">{formErrors.address}</div>
                        )}
                      </div>

                      <div className="col-md-6">
                        <label className="form-label fw-semibold">Date of Birth *</label>
                        <input
                          type="date"
                          name="dateOfBirth"
                          className={`form-control ${formErrors.dateOfBirth ? 'is-invalid' : ''}`}
                          value={form.dateOfBirth}
                          onChange={handleChange}
                          max={new Date().toISOString().split('T')[0]}
                          disabled={actionLoading}
                        />
                        {formErrors.dateOfBirth && (
                          <div className="invalid-feedback">{formErrors.dateOfBirth}</div>
                        )}
                      </div>

                      <div className="col-md-4">
                        <label className="form-label fw-semibold">Gender *</label>
                        <select
                          name="gender"
                          className={`form-select ${formErrors.gender ? 'is-invalid' : ''}`}
                          value={form.gender}
                          onChange={handleChange}
                          disabled={actionLoading}
                        >
                          <option value="">Select Gender</option>
                          <option value="MALE">Male</option>
                          <option value="FEMALE">Female</option>
                          <option value="OTHER">Other</option>
                        </select>
                        {formErrors.gender && (
                          <div className="invalid-feedback">{formErrors.gender}</div>
                        )}
                      </div>

                      <div className="col-md-4">
                        <label className="form-label fw-semibold">Blood Group</label>
                        <select
                          name="bloodGroup"
                          className="form-select"
                          value={form.bloodGroup}
                          onChange={handleChange}
                          disabled={actionLoading}
                        >
                          <option value="">Select</option>
                          <option value="A+">A+</option>
                          <option value="A-">A-</option>
                          <option value="B+">B+</option>
                          <option value="B-">B-</option>
                          <option value="AB+">AB+</option>
                          <option value="AB-">AB-</option>
                          <option value="O+">O+</option>
                          <option value="O-">O-</option>
                        </select>
                      </div>

                      <div className="col-md-4">
                        <label className="form-label fw-semibold">Emergency Contact</label>
                        <input
                          type="text"
                          name="emergencyContact"
                          className="form-control"
                          value={form.emergencyContact}
                          onChange={(e) => {
                            const value = e.target.value.replace(/[^0-9]/g, '');
                            handleChange({ target: { name: 'emergencyContact', value } });
                          }}
                          maxLength="10"
                          disabled={actionLoading}
                        />
                      </div>

                      <div className="col-12">
                        <label className="form-label fw-semibold">Medical History</label>
                        <textarea
                          name="medicalHistory"
                          className="form-control"
                          rows="3"
                          value={form.medicalHistory}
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
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          {editingPatient ? 'Updating...' : 'Creating...'}
                        </>
                      ) : (
                        <>
                          <i className={`bi ${editingPatient ? 'bi-check-circle' : 'bi-person-plus'} me-2`}></i>
                          {editingPatient ? 'Update Patient' : 'Create Patient'}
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
          .patient-row {
            transition: all 0.3s ease;
          }
          .patient-row:hover {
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