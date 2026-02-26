// import { useState } from "react";
// import API from "../../api/api";
// import DashboardLayout from "../../layout/DashboardLayout";

// export default function CreateAdmin() {

//   const role = localStorage.getItem("role");

//   const [form, setForm] = useState({
//     fullName: "",
//     email: "",
//     password: "",
//     phone: ""
//   });

//   const handleChange = (e) => {
//     setForm({...form, [e.target.name]: e.target.value});
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     await API.post("/super-admin/create-admin", form);
//     alert("Admin Created Successfully");
//   };

//   return (
//     <DashboardLayout role={role}>
//       <h3>Create Admin</h3>

//       <form onSubmit={handleSubmit} className="mt-4">

//         <input className="form-control mb-3" name="fullName" placeholder="Full Name" onChange={handleChange} required />
//         <input className="form-control mb-3" name="email" placeholder="Email" onChange={handleChange} required />
//         <input className="form-control mb-3" name="password" placeholder="Password" type="password" onChange={handleChange} required />
//         <input className="form-control mb-3" name="phone" placeholder="Phone" onChange={handleChange} required />

//         <button className="btn btn-primary">Create Admin</button>

//       </form>
//     </DashboardLayout>
//   );
// }
import { useState } from "react";
import API from "../../api/api";
import DashboardLayout from "../../layout/DashboardLayout";

export default function CreateAdmin() {

  const role = localStorage.getItem("role");

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    phone: ""
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage(null);

      await API.post("/super-admin/create-admin", form);

      setMessage({ type: "success", text: "Admin Created Successfully!" });

      // Reset form
      setForm({
        fullName: "",
        email: "",
        password: "",
        phone: ""
      });

    } catch (err) {
      setMessage({
        type: "danger",
        text: err.response?.data?.message || "Failed to create admin"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout role={role}>
      <div className="container-fluid px-4">

        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-8 col-12">

            <div className="card shadow-sm border-0 p-4">

              <h4 className="fw-bold mb-4 text-center">
                ➕ Create New Admin
              </h4>

              {message && (
                <div className={`alert alert-${message.type}`}>
                  {message.text}
                </div>
              )}

              <form onSubmit={handleSubmit}>

                {/* Full Name */}
                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Password */}
                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <div className="input-group">
                    <input
                      type={showPassword ? "text" : "password"}
                      className="form-control"
                      name="password"
                      value={form.password}
                      onChange={handleChange}
                      required
                    />
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>

                {/* Phone */}
                <div className="mb-4">
                  <label className="form-label">Phone Number</label>
                  <input
                    type="text"
                    className="form-control"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Submit Button */}
                <div className="d-grid">
                  <button
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? "Creating..." : "Create Admin"}
                  </button>
                </div>

              </form>

            </div>

          </div>
        </div>

      </div>
    </DashboardLayout>
  );
}