import { useEffect, useState } from "react";
import API from "../../api/api";
import DashboardLayout from "../../layout/DashboardLayout";

export default function DoctorPatientHistory() {

  const [appointments, setAppointments] = useState([]);
  const [doctorId, setDoctorId] = useState(null);
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    API.get("/doctors")
      .then(res => {
        const doc = res.data.data.find(d => d.userId == userId);
        if (doc) setDoctorId(doc.doctorId);
      });
  }, []);

  useEffect(() => {
    if (!doctorId) return;

    API.get(`/appointments/doctor/${doctorId}`)
      .then(res => {
        const completed = res.data.data.filter(
          a => a.status === "COMPLETED"
        );
        setAppointments(completed);
      });

  }, [doctorId]);

  return (
    <DashboardLayout role="DOCTOR">
      <h3 className="mb-4">🧾 Patient History</h3>

      <div className="card p-4 shadow-sm">
        <table className="table table-bordered">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Patient ID</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {appointments.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center">
                  No completed appointments
                </td>
              </tr>
            ) : (
              appointments.map((a, i) => (
                <tr key={a.appointmentId}>
                  <td>{i + 1}</td>
                  <td>{a.patientId}</td>
                  <td>{a.appointmentDate}</td>
                  <td>{a.appointmentTime}</td>
                  <td>
                    <span className="badge bg-success">
                      {a.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}