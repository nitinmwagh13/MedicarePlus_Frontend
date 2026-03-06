import { useEffect, useState } from "react";
import API from "../../api/api";
import DashboardLayout from "../../layout/DashboardLayout";

export default function DoctorFeedback() {

  const role = localStorage.getItem("role");
  const userId = localStorage.getItem("userId");

  const [doctorId, setDoctorId] = useState(null);
  const [feedbacks, setFeedbacks] = useState([]);
  const [avg, setAvg] = useState(0);

  useEffect(() => {
    API.get("/doctors").then(res => {
      const doctor = res.data.data.find(d => d.userId == userId);
      if (doctor) setDoctorId(doctor.doctorId);
    });
  }, []);

  useEffect(() => {
    if (!doctorId) return;

    API.get(`/doctors/${doctorId}/feedback`)
      .then(res => {
        setAvg(res.data.data.averageRating || 0);
        setFeedbacks(res.data.data.feedbacks || []);
      });

  }, [doctorId]);

  return (
    <DashboardLayout role={role}>
      <h3>⭐ Patient Reviews</h3>

      <div className="card p-3 mb-4 shadow">
        <h4>Average Rating: {avg.toFixed(1)}</h4>
      </div>

      {feedbacks.map(f => (
        <div key={f.feedbackId} className="card p-3 mb-2 shadow-sm">
          <p>⭐ {f.rating}</p>
          <p>{f.comment}</p>
        </div>
      ))}
    </DashboardLayout>
  );
}