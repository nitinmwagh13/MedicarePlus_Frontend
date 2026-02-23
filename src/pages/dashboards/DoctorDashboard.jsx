import { useEffect, useState } from "react";
import API from "../../api/api";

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
    <div>

      <h2 className="mb-4">Welcome Dr. {fullName}</h2>

      {/* ================= STATS ================= */}
      <div className="row g-4 mb-4">

        <div className="col-md-4">
          <div className="card p-3 bg-primary text-white">
            <h4>{todayCount}</h4>
            <p>Today's Appointments</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 bg-success text-white">
            <h4>{completedCount}</h4>
            <p>Completed</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 bg-warning text-dark">
            <h4>{pendingCount}</h4>
            <p>Pending</p>
          </div>
        </div>

      </div>

      {/* ================= TABLE ================= */}
      <div className="card p-4 shadow-sm">
        <h5 className="mb-3">My Appointments</h5>

        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th>#</th>
                <th>Patient ID</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {appointments.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center">
                    No appointments found
                  </td>
                </tr>
              ) : (
                appointments.map((appt, index) => (
                  <tr key={appt.appointmentId}>
                    <td>{index + 1}</td>
                    <td>{appt.patientId}</td>
                    <td>{appt.appointmentDate}</td>
                    <td>{appt.appointmentTime}</td>
                    <td>
                      <span className={statusBadge(appt.status)}>
                        {appt.status}
                      </span>
                    </td>
                    <td>

                      {appt.status === "PENDING" && (
                        <>
                          <button
                            className="btn btn-success btn-sm me-2"
                            onClick={() =>
                              updateStatus(appt.appointmentId, "APPROVED")
                            }
                          >
                            Approve
                          </button>

                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() =>
                              updateStatus(appt.appointmentId, "REJECTED")
                            }
                          >
                            Reject
                          </button>
                        </>
                      )}

                      {appt.status === "APPROVED" && (
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() =>
                            updateStatus(appt.appointmentId, "COMPLETED")
                          }
                        >
                          Mark Completed
                        </button>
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
  );
}