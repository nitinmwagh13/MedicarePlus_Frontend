

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const statsRes = await API.get("/admin/dashboard");
      const appointmentRes = await API.get("/appointments");

      setStats(statsRes.data.data);
      setAppointments(appointmentRes.data.data.slice(0, 5));
    } catch (error) {
      console.error("Dashboard Error:", error);
    }
  };

  if (!stats) return <h4>Loading dashboard...</h4>;

  return (
    <div>
      <h2 className="mb-4">Admin Dashboard</h2>

      {/* STAT CARDS */}
      <div className="row g-4">
        <div className="col-md-4">
          <div className="card bg-primary text-white p-4 text-center">
            <h3>{stats.totalDoctors}</h3>
            <p>Total Doctors</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card bg-success text-white p-4 text-center">
            <h3>{stats.totalPatients}</h3>
            <p>Total Patients</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card bg-warning text-dark p-4 text-center">
            <h3>{stats.totalAppointments}</h3>
            <p>Total Appointments</p>
          </div>
        </div>
      </div>

      {/* STATUS CARDS */}
      <div className="row g-4 mt-3">
        <div className="col-md-4">
          <div className="card bg-info text-white p-3 text-center">
            <h4>{stats.pendingAppointments}</h4>
            <p>Pending</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card bg-success text-white p-3 text-center">
            <h4>{stats.completedAppointments}</h4>
            <p>Completed</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card bg-danger text-white p-3 text-center">
            <h4>{stats.cancelledAppointments}</h4>
            <p>Cancelled</p>
          </div>
        </div>
      </div>

      {/* QUICK ACTIONS */}
      <div className="card mt-5 p-4">
        <h5>Quick Actions</h5>
        <div className="d-flex gap-3 mt-3">
          <button className="btn btn-primary" onClick={() => navigate("/doctors")}>
            Manage Doctors
          </button>
          <button className="btn btn-success" onClick={() => navigate("/patients")}>
            Manage Patients
          </button>
          <button className="btn btn-warning" onClick={() => navigate("/appointments")}>
            View Appointments
          </button>
        </div>
      </div>

      {/* RECENT APPOINTMENTS */}
      <div className="card mt-5 p-4">
        <h5>Recent Appointments</h5>

        <table className="table table-striped mt-3">
          <thead>
            <tr>
              <th>ID</th>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((a) => (
              <tr key={a.appointmentId}>
                <td>{a.appointmentId}</td>
                <td>{a.patientName || a.patientId}</td>
                <td>{a.doctorName || a.doctorId}</td>
                <td>{a.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}