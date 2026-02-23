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

  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await API.post("/super-admin/create-admin", form);
    alert("Admin Created Successfully");
  };

  return (
    <DashboardLayout role={role}>
      <h3>Create Admin</h3>

      <form onSubmit={handleSubmit} className="mt-4">

        <input className="form-control mb-3" name="fullName" placeholder="Full Name" onChange={handleChange} required />
        <input className="form-control mb-3" name="email" placeholder="Email" onChange={handleChange} required />
        <input className="form-control mb-3" name="password" placeholder="Password" type="password" onChange={handleChange} required />
        <input className="form-control mb-3" name="phone" placeholder="Phone" onChange={handleChange} required />

        <button className="btn btn-primary">Create Admin</button>

      </form>
    </DashboardLayout>
  );
}