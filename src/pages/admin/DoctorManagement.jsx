
// import { useEffect, useState } from "react";
// import API from "../../api/api";
// import DashboardLayout from "../../layout/DashboardLayout";

// export default function DoctorManagement() {

//   const role = localStorage.getItem("role");

//   const [doctors, setDoctors] = useState([]);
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
//       console.error(error);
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

//         <div className="d-flex justify-content-between align-items-center mb-4">
//           <h3>Doctor Management</h3>
//           <button className="btn btn-primary" onClick={openAddModal}>
//             + Add Doctor
//           </button>
//         </div>

//         <div className="card shadow-sm">
//           <div className="card-body">
//             <table className="table table-bordered table-hover">
//               <thead className="table-dark">
//                 <tr>
//                   <th>ID</th>
//                   <th>Specialization</th>
//                   <th>Experience</th>
//                   <th>Fee</th>
//                   <th>Bio</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {doctors.map((doc) => (
//                   <tr key={doc.doctorId}>
//                     <td>{doc.doctorId}</td>
//                     <td>{doc.specialization}</td>
//                     <td>{doc.experienceYears} yrs</td>
//                     <td>₹{doc.consultationFee}</td>
//                     <td>{doc.bio}</td>
//                     <td>
//                       <button
//                         className="btn btn-sm btn-warning me-2"
//                         onClick={() => openEditModal(doc)}
//                       >
//                         Edit
//                       </button>

//                       <button
//                         className="btn btn-sm btn-danger"
//                         onClick={() => handleDelete(doc.doctorId)}
//                       >
//                         Delete
//                       </button>
//                     </td>
//                   </tr>
//                 ))}

//                 {doctors.length === 0 && (
//                   <tr>
//                     <td colSpan="6" className="text-center">
//                       No Doctors Found
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {/* ================= MODAL ================= */}
//         {showModal && (
//           <div className="modal fade show d-block" tabIndex="-1">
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

//                     {/* USER DETAILS */}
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

//                     {/* DOCTOR DETAILS */}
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
//                       {editingDoctor ? "Update" : "Create Doctor"}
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

  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState(null);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    phone: "",
    specialization: "",
    experienceYears: "",
    consultationFee: "",
    bio: "",
  });

  // ================= FETCH DOCTORS =================
  const fetchDoctors = async () => {
    try {
      const res = await API.get("/doctors");
      setDoctors(res.data.data);
    } catch (error) {
      console.error("Error fetching doctors", error);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  // ================= SEARCH FILTER =================
  const filteredDoctors = doctors.filter((doc) =>
    doc.fullName?.toLowerCase().includes(search.toLowerCase()) ||
    doc.email?.toLowerCase().includes(search.toLowerCase()) ||
    doc.specialization?.toLowerCase().includes(search.toLowerCase())
  );

  // ================= HANDLE INPUT =================
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ================= OPEN ADD =================
  const openAddModal = () => {
    setEditingDoctor(null);
    setForm({
      fullName: "",
      email: "",
      password: "",
      phone: "",
      specialization: "",
      experienceYears: "",
      consultationFee: "",
      bio: "",
    });
    setShowModal(true);
  };

  // ================= OPEN EDIT =================
  const openEditModal = (doctor) => {
    setEditingDoctor(doctor);
    setForm({
      fullName: doctor.fullName || "",
      email: doctor.email || "",
      password: "",
      phone: doctor.phone || "",
      specialization: doctor.specialization,
      experienceYears: doctor.experienceYears,
      consultationFee: doctor.consultationFee,
      bio: doctor.bio,
    });
    setShowModal(true);
  };

  // ================= SAVE =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingDoctor) {
        await API.put(`/doctors/${editingDoctor.doctorId}`, form);
      } else {
        await API.post("/doctors", form);
      }

      setShowModal(false);
      fetchDoctors();

    } catch (error) {
      alert("Error saving doctor");
    }
  };

  // ================= DELETE =================
  const handleDelete = async (doctorId) => {
    if (!window.confirm("Delete this doctor?")) return;

    try {
      await API.delete(`/doctors/${doctorId}`);
      fetchDoctors();
    } catch (error) {
      alert("Delete failed");
    }
  };

  return (
    <DashboardLayout role={role}>
      <div className="container-fluid">

        {/* HEADER */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h3 className="fw-bold">Doctor Management</h3>
          <button className="btn btn-primary" onClick={openAddModal}>
            + Add Doctor
          </button>
        </div>

        {/* SEARCH BAR */}
        <div className="card shadow-sm mb-4">
          <div className="card-body">
            <input
              type="text"
              className="form-control"
              placeholder="🔍 Search by name, email or specialization..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* TABLE */}
        <div className="card shadow-sm">
          <div className="card-body table-responsive">

            <table className="table table-hover align-middle">

              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Specialization</th>
                  <th>Experience</th>
                  <th>Fee</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredDoctors.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center text-muted py-4">
                      No Doctors Found
                    </td>
                  </tr>
                ) : (
                  filteredDoctors.map((doc) => (
                    <tr key={doc.doctorId}>
                      <td>{doc.doctorId}</td>
                      <td className="fw-semibold">{doc.fullName}</td>
                      <td>
                        <span className="badge bg-info text-dark">
                          {doc.specialization}
                        </span>
                      </td>
                      <td>{doc.experienceYears} yrs</td>
                      <td>₹{doc.consultationFee}</td>

                      <td>
                        <button
                          className="btn btn-sm btn-warning me-2"
                          onClick={() => openEditModal(doc)}
                        >
                          Edit
                        </button>

                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(doc.doctorId)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>

            </table>

          </div>
        </div>

        {/* MODAL */}
        {showModal && (
          <div className="modal fade show d-block">
            <div className="modal-dialog modal-lg">
              <div className="modal-content">

                <div className="modal-header">
                  <h5 className="modal-title">
                    {editingDoctor ? "Edit Doctor" : "Add Doctor"}
                  </h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setShowModal(false)}
                  ></button>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="modal-body">

                    <input
                      type="text"
                      name="fullName"
                      placeholder="Full Name"
                      className="form-control mb-3"
                      value={form.fullName}
                      onChange={handleChange}
                      required
                    />

                    <input
                      type="email"
                      name="email"
                      placeholder="Email"
                      className="form-control mb-3"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />

                    {!editingDoctor && (
                      <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        className="form-control mb-3"
                        value={form.password}
                        onChange={handleChange}
                        required
                      />
                    )}

                    <input
                      type="text"
                      name="phone"
                      placeholder="Phone"
                      className="form-control mb-3"
                      value={form.phone}
                      onChange={handleChange}
                      required
                    />

                    <input
                      type="text"
                      name="specialization"
                      placeholder="Specialization"
                      className="form-control mb-3"
                      value={form.specialization}
                      onChange={handleChange}
                      required
                    />

                    <input
                      type="number"
                      name="experienceYears"
                      placeholder="Experience Years"
                      className="form-control mb-3"
                      value={form.experienceYears}
                      onChange={handleChange}
                      required
                    />

                    <input
                      type="number"
                      name="consultationFee"
                      placeholder="Consultation Fee"
                      className="form-control mb-3"
                      value={form.consultationFee}
                      onChange={handleChange}
                      required
                    />

                    <textarea
                      name="bio"
                      placeholder="Doctor Bio"
                      className="form-control"
                      value={form.bio}
                      onChange={handleChange}
                    ></textarea>

                  </div>

                  <div className="modal-footer">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setShowModal(false)}
                    >
                      Cancel
                    </button>

                    <button type="submit" className="btn btn-primary">
                      {editingDoctor ? "Update Doctor" : "Create Doctor"}
                    </button>
                  </div>

                </form>

              </div>
            </div>
          </div>
        )}

      </div>
    </DashboardLayout>
  );
}