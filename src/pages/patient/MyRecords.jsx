import { useEffect, useState } from "react";
import API from "../../api/api";
import DashboardLayout from "../../layout/DashboardLayout";

export default function MyRecords() {

  const role = localStorage.getItem("role");
  const userId = localStorage.getItem("userId");

  const [patientId, setPatientId] = useState(null);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  // ================= FETCH PATIENT =================
  const fetchPatient = async () => {
    try {
      const res = await API.get(`/patients/user/${userId}`);
      setPatientId(res.data.data.patientId);
    } catch (err) {
      console.error("Patient fetch error");
    }
  };

  // ================= FETCH RECORDS =================
  const fetchRecords = async (id) => {
    try {
      const res = await API.get(`/medical-records/patient/${id}`);
      setRecords(res.data.data);
    } catch (err) {
      console.error("Record fetch error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatient();
  }, []);

  useEffect(() => {
    if (patientId) {
      fetchRecords(patientId);
    }
  }, [patientId]);

  return (
    <DashboardLayout role={role}>
      <div className="container">

        <div className="card shadow-lg border-0">

          <div className="card-header bg-success text-white">
            <h4 className="mb-0">📋 My Medical Records</h4>
          </div>

          <div className="card-body">

            {loading ? (
              <div className="text-center py-4">
                <div className="spinner-border text-primary" />
                <p className="mt-3">Loading records...</p>
              </div>
            ) : records.length === 0 ? (
              <div className="text-center py-5 text-muted">
                <h5>No medical records found</h5>
                <p>Your completed appointments will appear here.</p>
              </div>
            ) : (
              <div className="table-responsive">

                <table className="table table-bordered table-hover align-middle">
                  <thead className="table-dark">
                    <tr>
                      <th>Appointment ID</th>
                      <th>Diagnosis</th>
                      <th>Prescription</th>
                      <th>Notes</th>
                      <th>Follow-up Date</th>
                    </tr>
                  </thead>

                  <tbody>
                    {records.map((record) => (
                      <tr key={record.recordId}>
                        <td>{record.appointmentId}</td>
                        <td>{record.diagnosis}</td>
                        <td>{record.prescription}</td>
                        <td>{record.notes}</td>
                        <td>
                          {record.followUpDate
                            ? record.followUpDate
                            : "N/A"}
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
    </DashboardLayout>
  );
}