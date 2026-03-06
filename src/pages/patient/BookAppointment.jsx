// import { useEffect, useState } from "react";
// import API from "../../api/api";
// import DashboardLayout from "../../layout/DashboardLayout";
// import { addNotification } from "../../utils/notificationService";
// export default function BookAppointment() {

//   const role = localStorage.getItem("role");
//   const userId = localStorage.getItem("userId");

//   const [patientId, setPatientId] = useState(null);
//   const [doctors, setDoctors] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [successMsg, setSuccessMsg] = useState("");

//   const [form, setForm] = useState({
//     doctorId: "",
//     appointmentDate: "",
//     appointmentTime: "",
//     reason: ""
//   });

//   // ================= FETCH PATIENT =================
//   const fetchPatient = async () => {
//     try {
//       const res = await API.get(`/patients/user/${userId}`);
//       setPatientId(res.data.data.patientId);
//     } catch (err) {
//       console.error("Patient fetch error");
//     }
//   };

//   const doctorUserId = doctors.find(
//   d => d.doctorId == form.doctorId
// )?.userId;

// addNotification(
//   doctorUserId,
//   "New appointment booked by patient.",
//   "APPOINTMENT"
// );

//   // ================= FETCH DOCTORS =================
//   const fetchDoctors = async () => {
//     try {
//       const res = await API.get("/doctors");
//       setDoctors(res.data.data);
//     } catch (err) {
//       console.error("Doctor fetch error");
//     }
//   };

//   // ================= BOOK APPOINTMENT =================
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!form.doctorId || !form.appointmentDate || !form.appointmentTime) {
//       alert("Please fill all required fields");
//       return;
//     }

//     try {
//       setLoading(true);

//       await API.post(`/appointments/${patientId}`, form);

//       setSuccessMsg("Appointment booked successfully! Waiting for approval.");

//       setForm({
//         doctorId: "",
//         appointmentDate: "",
//         appointmentTime: "",
//         reason: ""
//       });

//     } catch (error) {
//       alert("Booking failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchPatient();
//     fetchDoctors();
//   }, []);

//   const today = new Date().toISOString().split("T")[0];

//   return (
//     <DashboardLayout role={role}>

//       <div className="container">

//         <div className="card shadow-lg border-0">

//           <div className="card-header bg-primary text-white">
//             <h4 className="mb-0">📅 Book Appointment</h4>
//           </div>

//           <div className="card-body p-4">

//             {successMsg && (
//               <div className="alert alert-success">
//                 {successMsg}
//               </div>
//             )}

//             <form onSubmit={handleSubmit}>

//               {/* Doctor Select */}
//               <div className="mb-3">
//                 <label className="form-label">Select Doctor</label>
//                 <select
//                   className="form-select"
//                   value={form.doctorId}
//                   onChange={(e) =>
//                     setForm({ ...form, doctorId: e.target.value })
//                   }
//                   required
//                 >
//                   <option value="">-- Choose Doctor --</option>
//                   {doctors.map((doc) => (
//                     <option key={doc.doctorId} value={doc.doctorId}>
//                       {doc.fullName} - {doc.specialization}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               {/* Date */}
//               <div className="mb-3">
//                 <label className="form-label">Appointment Date</label>
//                 <input
//                   type="date"
//                   className="form-control"
//                   min={today}
//                   value={form.appointmentDate}
//                   onChange={(e) =>
//                     setForm({ ...form, appointmentDate: e.target.value })
//                   }
//                   required
//                 />
//               </div>

//               {/* Time */}
//               <div className="mb-3">
//                 <label className="form-label">Appointment Time</label>
//                 <input
//                   type="time"
//                   className="form-control"
//                   value={form.appointmentTime}
//                   onChange={(e) =>
//                     setForm({ ...form, appointmentTime: e.target.value })
//                   }
//                   required
//                 />
//               </div>

//               {/* Reason */}
//               <div className="mb-3">
//                 <label className="form-label">Reason</label>
//                 <textarea
//                   className="form-control"
//                   rows="3"
//                   placeholder="Describe your problem..."
//                   value={form.reason}
//                   onChange={(e) =>
//                     setForm({ ...form, reason: e.target.value })
//                   }
//                 />
//               </div>

//               {/* Submit Button */}
//               <div className="d-grid">
//                 <button
//                   className="btn btn-primary btn-lg"
//                   disabled={loading}
//                 >
//                   {loading ? "Booking..." : "Book Appointment"}
//                 </button>
//               </div>

//             </form>

//           </div>
//         </div>

//       </div>

//     </DashboardLayout>
//   );
// }



import { useEffect, useState } from "react";
import API from "../../api/api";
import DashboardLayout from "../../layout/DashboardLayout";
import { addNotification } from "../../utils/notificationService";

export default function BookAppointment() {

  const role = localStorage.getItem("role");
  const userId = localStorage.getItem("userId");

  const [patientId, setPatientId] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const [form, setForm] = useState({
    doctorId: "",
    appointmentDate: "",
    appointmentTime: "",
    reason: ""
  });

  // Fetch Patient
  const fetchPatient = async () => {
    const res = await API.get(`/patients/user/${userId}`);
    setPatientId(res.data.data.patientId);
  };

  // Fetch Doctors
  const fetchDoctors = async () => {
    const res = await API.get("/doctors");
    setDoctors(res.data.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.doctorId || !form.appointmentDate || !form.appointmentTime) {
      alert("Please fill all required fields");
      return;
    }

    try {
      setLoading(true);

      await API.post(`/appointments/${patientId}`, form);

      // 🔔 Notify Doctor
      const selectedDoctor = doctors.find(
        d => d.doctorId == form.doctorId
      );

      if (selectedDoctor) {
        addNotification(
          selectedDoctor.userId,
          "📅 New appointment booked by patient.",
          "APPOINTMENT"
        );
      }

      setSuccessMsg("Appointment booked successfully!");

      setForm({
        doctorId: "",
        appointmentDate: "",
        appointmentTime: "",
        reason: ""
      });

    } catch (error) {
      alert("Booking failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatient();
    fetchDoctors();
  }, []);

  const today = new Date().toISOString().split("T")[0];

  return (
    <DashboardLayout role={role}>
      <div className="container">
        <div className="card shadow-lg border-0">
          <div className="card-header bg-primary text-white">
            <h4>📅 Book Appointment</h4>
          </div>

          <div className="card-body p-4">

            {successMsg && (
              <div className="alert alert-success">{successMsg}</div>
            )}

            <form onSubmit={handleSubmit}>

              <div className="mb-3">
                <label>Select Doctor</label>
                <select
                  className="form-select"
                  value={form.doctorId}
                  onChange={(e) =>
                    setForm({ ...form, doctorId: e.target.value })
                  }
                  required
                >
                  <option value="">-- Choose Doctor --</option>
                  {doctors.map(doc => (
                    <option key={doc.doctorId} value={doc.doctorId}>
                      {doc.fullName} - {doc.specialization}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <label>Date</label>
                <input
                  type="date"
                  className="form-control"
                  min={today}
                  value={form.appointmentDate}
                  onChange={(e) =>
                    setForm({ ...form, appointmentDate: e.target.value })
                  }
                  required
                />
              </div>

              <div className="mb-3">
                <label>Time</label>
                <input
                  type="time"
                  className="form-control"
                  value={form.appointmentTime}
                  onChange={(e) =>
                    setForm({ ...form, appointmentTime: e.target.value })
                  }
                  required
                />
              </div>

              <div className="mb-3">
                <label>Reason</label>
                <textarea
                  className="form-control"
                  rows="3"
                  value={form.reason}
                  onChange={(e) =>
                    setForm({ ...form, reason: e.target.value })
                  }
                />
              </div>

              <button className="btn btn-primary w-100" disabled={loading}>
                {loading ? "Booking..." : "Book Appointment"}
              </button>

            </form>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}