import { useEffect, useState } from "react";
import API from "../../api/api";
import DashboardLayout from "../../layout/DashboardLayout";

export default function PatientFeedback() {

  const role = localStorage.getItem("role");
  const userId = localStorage.getItem("userId");

  const [patientId, setPatientId] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  useEffect(() => {
    API.get(`/patients/user/${userId}`)
      .then(res => setPatientId(res.data.data.patientId));
  }, []);

  useEffect(() => {
    if (!patientId) return;

    API.get(`/appointments/patient/${patientId}`)
      .then(res => {
        const completed = res.data.data.filter(a => a.status === "COMPLETED");
        setAppointments(completed);
      });
  }, [patientId]);

  const submitFeedback = async (appointment) => {
    await API.post("/patients/feedback", {
      appointmentId: appointment.appointmentId,
      doctorId: appointment.doctorId,
      patientId,
      rating,
      comment
    });

    alert("Feedback Submitted!");
  };

  return (
    <DashboardLayout role={role}>
      <h3>⭐ Give Feedback</h3>

      {appointments.map(a => (
        <div key={a.appointmentId} className="card p-3 mb-3 shadow-sm">
          <p><strong>Date:</strong> {a.appointmentDate}</p>

          <div className="mb-2">
            {[1,2,3,4,5].map(star => (
              <span
                key={star}
                style={{
                  fontSize: "24px",
                  cursor: "pointer",
                  color: star <= rating ? "#ffc107" : "#ccc"
                }}
                onClick={() => setRating(star)}
              >
                ★
              </span>
            ))}
          </div>

          <textarea
            className="form-control mb-2"
            placeholder="Write review..."
            onChange={(e) => setComment(e.target.value)}
          />

          <button
            className="btn btn-success btn-sm"
            onClick={() => submitFeedback(a)}
          >
            Submit
          </button>
        </div>
      ))}
    </DashboardLayout>
  );
}