import { useEffect, useState } from "react";
import API from "../../api/api";
import DashboardLayout from "../../layout/DashboardLayout";

export default function DoctorPaymentStatus() {

  const [doctorId, setDoctorId] = useState(null);
  const [bills, setBills] = useState([]);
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

    API.get("/billing")
      .then(res => {
        setBills(res.data.data);
      });

  }, [doctorId]);

  const paidCount = bills.filter(b => b.paymentStatus === "PAID").length;
  const pendingCount = bills.filter(b => b.paymentStatus === "PENDING").length;

  return (
    <DashboardLayout role="DOCTOR">
      <h3 className="mb-4">💳 Patient Payment Status</h3>

      <div className="row mb-4">
        <div className="col-md-6">
          <div className="card bg-success text-white p-3">
            <h4>{paidCount}</h4>
            <p>Paid Bills</p>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card bg-warning text-dark p-3">
            <h4>{pendingCount}</h4>
            <p>Pending Bills</p>
          </div>
        </div>
      </div>

      <div className="card p-4 shadow-sm">
        <table className="table table-hover">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Appointment ID</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Method</th>
            </tr>
          </thead>
          <tbody>
            {bills.map(b => (
              <tr key={b.billId}>
                <td>{b.billId}</td>
                <td>{b.appointmentId}</td>
                <td>₹{b.amount}</td>
                <td>
                  <span className={`badge ${
                    b.paymentStatus === "PAID"
                      ? "bg-success"
                      : "bg-danger"
                  }`}>
                    {b.paymentStatus}
                  </span>
                </td>
                <td>{b.paymentMethod}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}