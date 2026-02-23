import { useEffect, useState } from "react";
import API from "../../api/api";
import DashboardLayout from "../../layout/DashboardLayout";

export default function PatientManagement() {

  const role = localStorage.getItem("role");

  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const patientsPerPage = 5;

  const [showModal, setShowModal] = useState(false);
  const [editingPatient, setEditingPatient] = useState(null);

  const emptyForm = {
    fullName: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    dateOfBirth: "",
    gender: "",
  };

  const [form, setForm] = useState(emptyForm);

  // ================= FETCH =================
  const fetchPatients = async () => {
    const res = await API.get("/patients");
    setPatients(res.data.data);
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  // ================= SEARCH =================
  const filteredPatients = patients.filter((p) =>
    p.address?.toLowerCase().includes(search.toLowerCase()) ||
    p.gender?.toLowerCase().includes(search.toLowerCase())
  );

  // ================= PAGINATION =================
  const indexOfLast = currentPage * patientsPerPage;
  const indexOfFirst = indexOfLast - patientsPerPage;
  const currentPatients = filteredPatients.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredPatients.length / patientsPerPage);

  // ================= HANDLERS =================
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const openAddModal = () => {
    setEditingPatient(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (patient) => {
    setEditingPatient(patient);
    setForm({
      ...emptyForm,
      address: patient.address || "",
      dateOfBirth: patient.dateOfBirth || "",
      gender: patient.gender || "",
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingPatient) {
      await API.put(`/patients/${editingPatient.patientId}`, {
        address: form.address,
        dateOfBirth: form.dateOfBirth,
        gender: form.gender,
      });
    } else {
      await API.post("/patients", form);
    }

    setShowModal(false);
    fetchPatients();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this patient?")) return;
    await API.delete(`/patients/${id}`);
    fetchPatients();
  };

  return (
    <DashboardLayout role={role}>
      <div className="container-fluid">

        {/* HEADER */}
        <div className="card shadow-sm p-4 mb-4">
          <div className="d-flex justify-content-between align-items-center">
            <h3 className="fw-bold text-primary">Patient Management</h3>

            <button className="btn btn-success" onClick={openAddModal}>
              <i className="bi bi-plus-lg"></i> Add Patient
            </button>
          </div>

          {/* SEARCH BAR */}
          <div className="mt-3">
            <input
              type="text"
              placeholder="Search by address or gender..."
              className="form-control"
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
                  <th>Address</th>
                  <th>DOB</th>
                  <th>Gender</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentPatients.map((p) => (
                  <tr key={p.patientId}>
                    <td className="fw-bold">{p.patientId}</td>
                    <td>{p.address}</td>
                    <td>{p.dateOfBirth}</td>
                    <td>
                      <span className={`badge ${
                        p.gender === "MALE"
                          ? "bg-primary"
                          : p.gender === "FEMALE"
                          ? "bg-danger"
                          : "bg-secondary"
                      }`}>
                        {p.gender}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => openEditModal(p)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(p.patientId)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}

                {currentPatients.length === 0 && (
                  <tr>
                    <td colSpan="5" className="text-center text-muted">
                      No patients found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* PAGINATION */}
          <div className="card-footer d-flex justify-content-center">
            <nav>
              <ul className="pagination mb-0">
                {[...Array(totalPages)].map((_, index) => (
                  <li
                    key={index}
                    className={`page-item ${
                      currentPage === index + 1 ? "active" : ""
                    }`}
                  >
                    <button
                      className="page-link"
                      onClick={() => setCurrentPage(index + 1)}
                    >
                      {index + 1}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* MODAL */}
        {showModal && (
          <div className="modal fade show d-block">
            <div className="modal-dialog">
              <div className="modal-content shadow-lg">

                <div className="modal-header bg-primary text-white">
                  <h5 className="modal-title">
                    {editingPatient ? "Edit Patient" : "Add Patient"}
                  </h5>
                  <button
                    className="btn-close btn-close-white"
                    onClick={() => setShowModal(false)}
                  ></button>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="modal-body">

                    {!editingPatient && (
                      <>
                        <input
                          type="text"
                          name="fullName"
                          placeholder="Full Name"
                          className="form-control mb-2"
                          value={form.fullName}
                          onChange={handleChange}
                          required
                        />
                        <input
                          type="email"
                          name="email"
                          placeholder="Email"
                          className="form-control mb-2"
                          value={form.email}
                          onChange={handleChange}
                          required
                        />
                        <input
                          type="password"
                          name="password"
                          placeholder="Password"
                          className="form-control mb-2"
                          value={form.password}
                          onChange={handleChange}
                          required
                        />
                        <input
                          type="text"
                          name="phone"
                          placeholder="Phone"
                          className="form-control mb-2"
                          value={form.phone}
                          onChange={handleChange}
                          required
                        />
                      </>
                    )}

                    <input
                      type="text"
                      name="address"
                      placeholder="Address"
                      className="form-control mb-2"
                      value={form.address}
                      onChange={handleChange}
                    />

                    <input
                      type="date"
                      name="dateOfBirth"
                      className="form-control mb-2"
                      value={form.dateOfBirth}
                      onChange={handleChange}
                    />

                    <select
                      name="gender"
                      className="form-control"
                      value={form.gender}
                      onChange={handleChange}
                    >
                      <option value="">Select Gender</option>
                      <option value="MALE">Male</option>
                      <option value="FEMALE">Female</option>
                      <option value="OTHER">Other</option>
                    </select>

                  </div>

                  <div className="modal-footer">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setShowModal(false)}
                    >
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-success">
                      {editingPatient ? "Update" : "Create"}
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