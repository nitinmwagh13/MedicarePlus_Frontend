import { useEffect, useState } from "react";
import API from "../../api/api";
import DashboardLayout from "../../layout/DashboardLayout";

export default function Billing() {

  const role = localStorage.getItem("role");
  const userId = localStorage.getItem("userId");
  const fullName = localStorage.getItem("fullName");

  const [patientId, setPatientId] = useState(null);
  const [bills, setBills] = useState([]);
  const [filteredBills, setFilteredBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterDate, setFilterDate] = useState("");

  // ================= FETCH PATIENT =================
  const fetchPatient = async () => {
    const res = await API.get(`/patients/user/${userId}`);
    setPatientId(res.data.data.patientId);
  };

  // ================= FETCH BILLS =================
  const fetchBills = async (id) => {
    try {
      const res = await API.get(`/billing/patient/${id}`);
      setBills(res.data.data);
      setFilteredBills(res.data.data);
    } catch (err) {
      console.error("Billing fetch error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatient();
  }, []);

  useEffect(() => {
    if (patientId) fetchBills(patientId);
  }, [patientId]);

  // ================= PAYMENT =================
  const handlePayment = async (billId) => {
    const method = prompt("Enter Payment Method (CASH / CARD / UPI):", "CASH");
    if (!method) return;

    try {
      await API.patch(`/billing/${billId}/pay?paymentMethod=${method}`);
      fetchBills(patientId);
      alert("Payment successful!");
    } catch {
      alert("Payment failed!");
    }
  };

  // ================= DATE FILTER =================
  const handleFilter = () => {
    if (!filterDate) {
      setFilteredBills(bills);
      return;
    }

    const filtered = bills.filter(
      (bill) => bill.billDate?.startsWith(filterDate)
    );

    setFilteredBills(filtered);
  };

  // ================= DOWNLOAD INVOICE =================
  const downloadInvoice = (bill) => {

    const invoiceWindow = window.open("", "_blank");

    invoiceWindow.document.write(`
      <html>
      <head>
        <title>Invoice #${bill.billId}</title>
        <style>
          body { font-family: Arial; padding: 40px; }
          h2 { color: #0d6efd; }
          table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          th, td { border: 1px solid #ddd; padding: 10px; }
          th { background: #f4f4f4; }
          .paid { color: green; font-weight: bold; }
          .pending { color: red; font-weight: bold; }
        </style>
      </head>
      <body>

        <h2>MediCare+ Hospital</h2>
        <hr/>

        <p><strong>Invoice ID:</strong> ${bill.billId}</p>
        <p><strong>Patient:</strong> ${fullName}</p>
        <p><strong>Appointment ID:</strong> ${bill.appointmentId}</p>
        <p><strong>Amount:</strong> ₹${bill.amount}</p>
        <p><strong>Status:</strong> 
          <span class="${bill.paymentStatus === "PAID" ? "paid" : "pending"}">
            ${bill.paymentStatus}
          </span>
        </p>
        <p><strong>Payment Method:</strong> ${bill.paymentMethod || "N/A"}</p>

        <br/><br/>
        <p>Thank you for choosing MediCare+</p>

      </body>
      </html>
    `);

    invoiceWindow.document.close();
    invoiceWindow.print();
  };

  const totalPaid = bills
    .filter((b) => b.paymentStatus === "PAID")
    .reduce((sum, b) => sum + Number(b.amount), 0);

  return (
    <DashboardLayout role={role}>
      <div className="container">

        <div className="card shadow-lg border-0">

          <div className="card-header bg-dark text-white d-flex justify-content-between">
            <h4>💳 Billing History</h4>
            <div>
              <strong>Total Paid: ₹{totalPaid}</strong>
            </div>
          </div>

          <div className="card-body">

            {/* DATE FILTER */}
            <div className="row mb-3">
              <div className="col-md-4">
                <input
                  type="date"
                  className="form-control"
                  value={filterDate}
                  onChange={(e) => setFilterDate(e.target.value)}
                />
              </div>
              <div className="col-md-2">
                <button
                  className="btn btn-primary w-100"
                  onClick={handleFilter}
                >
                  Filter
                </button>
              </div>
            </div>

            {loading ? (
              <div className="text-center py-4">
                <div className="spinner-border text-primary" />
              </div>
            ) : filteredBills.length === 0 ? (
              <div className="text-center py-5 text-muted">
                <h5>No billing history found</h5>
              </div>
            ) : (
              <div className="table-responsive">

                <table className="table table-bordered table-hover">
                  <thead className="table-dark">
                    <tr>
                      <th>Bill ID</th>
                      <th>Appointment ID</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Method</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredBills.map((bill) => (
                      <tr key={bill.billId}>
                        <td>{bill.billId}</td>
                        <td>{bill.appointmentId}</td>
                        <td>₹{bill.amount}</td>

                        <td>
                          <span className={`badge ${
                            bill.paymentStatus === "PAID"
                              ? "bg-success"
                              : "bg-danger"
                          }`}>
                            {bill.paymentStatus}
                          </span>
                        </td>

                        <td>{bill.paymentMethod || "N/A"}</td>

                        <td>
                          {bill.paymentStatus !== "PAID" && (
                            <button
                              className="btn btn-success btn-sm me-2"
                              onClick={() => handlePayment(bill.billId)}
                            >
                              Pay
                            </button>
                          )}

                          <button
                            className="btn btn-secondary btn-sm"
                            onClick={() => downloadInvoice(bill)}
                          >
                            Download
                          </button>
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