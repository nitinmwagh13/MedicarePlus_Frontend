// // import { useEffect, useState } from "react";
// // import API from "../../api/api";
// // import DashboardLayout from "../../layout/DashboardLayout";

// // export default function PatientDashboard() {

// //   const role = localStorage.getItem("role");
// //   const userId = localStorage.getItem("userId");

// //   const [patientId, setPatientId] = useState(null);
// //   const [appointments, setAppointments] = useState([]);

// //   const fetchPatient = async () => {
// //     const res = await API.get(`/patients/user/${userId}`);
// //     setPatientId(res.data.data.patientId);
// //   };

// //   const fetchAppointments = async (id) => {
// //     const res = await API.get(`/appointments/patient/${id}`);
// //     setAppointments(res.data.data);
// //   };

// //   useEffect(() => {
// //     fetchPatient();
// //   }, []);

// //   useEffect(() => {
// //     if (patientId) {
// //       fetchAppointments(patientId);
// //     }
// //   }, [patientId]);

// //   return (
// //     <DashboardLayout role={role}>
// //       <h3 className="mb-4">My Appointment Status</h3>

// //       <div className="card shadow-sm">
// //         <div className="card-body table-responsive">

// //           <table className="table table-bordered">
// //             <thead className="table-dark">
// //               <tr>
// //                 <th>Date</th>
// //                 <th>Time</th>
// //                 <th>Doctor</th>
// //                 <th>Status</th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {appointments.map((a) => (
// //                 <tr key={a.appointmentId}>
// //                   <td>{a.appointmentDate}</td>
// //                   <td>{a.appointmentTime}</td>
// //                   <td>{a.doctorId}</td>
// //                   <td>
// //                     <span className={`badge ${
// //                       a.status === "PENDING"
// //                         ? "bg-warning text-dark"
// //                         : a.status === "APPROVED"
// //                         ? "bg-success"
// //                         : "bg-danger"
// //                     }`}>
// //                       {a.status}
// //                     </span>
// //                   </td>
// //                 </tr>
// //               ))}
// //             </tbody>
// //           </table>

// //         </div>
// //       </div>
// //     </DashboardLayout>
// //   );
// // }import { useEffect, useState } from "react";
// import API from "../../api/api";

// export default function PatientDashboard() {

//   const userId = localStorage.getItem("userId");

//   const [patientId, setPatientId] = useState(null);
//   const [appointments, setAppointments] = useState([]);

//   const fetchPatient = async () => {
//     const res = await API.get(`/patients/user/${userId}`);
//     setPatientId(res.data.data.patientId);
//   };

//   const fetchAppointments = async (id) => {
//     const res = await API.get(`/appointments/patient/${id}`);
//     setAppointments(res.data.data);
//   };

//   useEffect(() => {
//     fetchPatient();
//   }, []);

//   useEffect(() => {
//     if (patientId) {
//       fetchAppointments(patientId);
//     }
//   }, [patientId]);

//   return (
//     <>
//       <h3 className="mb-4">📊 My Appointment Status</h3>

//       <div className="card shadow-sm">
//         <div className="card-body table-responsive">

//           <table className="table table-bordered">
//             <thead className="table-dark">
//               <tr>
//                 <th>Date</th>
//                 <th>Time</th>
//                 <th>Doctor</th>
//                 <th>Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {appointments.map((a) => (
//                 <tr key={a.appointmentId}>
//                   <td>{a.appointmentDate}</td>
//                   <td>{a.appointmentTime}</td>
//                   <td>{a.doctorId}</td>
//                   <td>
//                     <span className={`badge ${
//                       a.status === "PENDING"
//                         ? "bg-warning text-dark"
//                         : a.status === "APPROVED"
//                         ? "bg-success"
//                         : a.status === "COMPLETED"
//                         ? "bg-primary"
//                         : "bg-danger"
//                     }`}>
//                       {a.status}
//                     </span>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>

//         </div>
//       </div>
//     </>
//   );
// }

import { useEffect, useState } from "react";
import API from "../../api/api";

export default function PatientDashboard() {

  const userId = localStorage.getItem("userId");

  const [patientId, setPatientId] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPatient = async () => {
    const res = await API.get(`/patients/user/${userId}`);
    setPatientId(res.data.data.patientId);
  };

  const fetchAppointments = async (id) => {
    try {
      const res = await API.get(`/appointments/patient/${id}`);
      setAppointments(res.data.data);
    } catch (err) {
      console.error("Appointment fetch error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatient();
  }, []);

  useEffect(() => {
    if (patientId) fetchAppointments(patientId);
  }, [patientId]);

  const total = appointments.length;
  const pending = appointments.filter(a => a.status === "PENDING").length;
  const approved = appointments.filter(a => a.status === "APPROVED").length;
  const completed = appointments.filter(a => a.status === "COMPLETED").length;

  const recentAppointments = appointments.slice(0, 5);

  return (
    <div className="container mt-4">

      <h3 className="mb-4">📊 Patient Dashboard</h3>

      <div className="row mb-4">

        <div className="col-md-3">
          <div className="card shadow-sm border-0 text-center">
            <div className="card-body">
              <h5>Total</h5>
              <h2>{total}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0 text-center bg-warning text-dark">
            <div className="card-body">
              <h5>Pending</h5>
              <h2>{pending}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0 text-center bg-success text-white">
            <div className="card-body">
              <h5>Approved</h5>
              <h2>{approved}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0 text-center bg-primary text-white">
            <div className="card-body">
              <h5>Completed</h5>
              <h2>{completed}</h2>
            </div>
          </div>
        </div>

      </div>

      <div className="card shadow-sm border-0">

        <div className="card-header bg-dark text-white">
          <h5 className="mb-0">Recent Appointments</h5>
        </div>

        <div className="card-body">

          {loading ? (
            <div className="text-center py-4">
              <div className="spinner-border text-primary" />
            </div>
          ) : recentAppointments.length === 0 ? (
            <div className="text-center text-muted py-4">
              No appointments found.
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover">
                <thead className="table-light">
                  <tr>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Doctor</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentAppointments.map((a) => (
                    <tr key={a.appointmentId}>
                      <td>{a.appointmentDate}</td>
                      <td>{a.appointmentTime}</td>
                      <td>{a.doctorId}</td>
                      <td>
                        <span className={`badge ${
                          a.status === "PENDING"
                            ? "bg-warning text-dark"
                            : a.status === "APPROVED"
                            ? "bg-success"
                            : a.status === "COMPLETED"
                            ? "bg-primary"
                            : "bg-danger"
                        }`}>
                          {a.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        </div>
      </div>

    </div>
  );
}