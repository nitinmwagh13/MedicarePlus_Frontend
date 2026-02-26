
// import { useEffect, useState } from "react";
// import API from "../../api/api";
// import DashboardLayout from "../../layout/DashboardLayout";

// export default function MyRecords() {

//   const role = localStorage.getItem("role");
//   const userId = localStorage.getItem("userId");

//   const [patientId, setPatientId] = useState(null);
//   const [records, setRecords] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchPatient = async () => {
//       const res = await API.get(`/patients/user/${userId}`);
//       setPatientId(res.data.data.patientId);
//     };
//     fetchPatient();
//   }, []);

//   useEffect(() => {
//     if (!patientId) return;

//     const fetchRecords = async () => {
//       const res = await API.get(`/medical-records/patient/${patientId}`);
//       setRecords(res.data.data);
//       setLoading(false);
//     };

//     fetchRecords();
//   }, [patientId]);

//   return (
//     <DashboardLayout role={role}>
//       <div className="container-fluid">

//         <h3 className="mb-4 fw-bold">📋 Medical Records</h3>

//         {loading ? (
//           <div className="text-center py-5">
//             <div className="spinner-border text-primary"></div>
//           </div>
//         ) : records.length === 0 ? (
//           <div className="text-center py-5 text-muted">
//             No medical records found
//           </div>
//         ) : (
//           <div className="card shadow p-4">
//             <div className="table-responsive">
//               <table className="table table-hover">
//                 <thead className="table-dark">
//                   <tr>
//                     <th>Appointment</th>
//                     <th>Diagnosis</th>
//                     <th>Prescription</th>
//                     <th>Notes</th>
//                     <th>Follow Up</th>
//                   </tr>
//                 </thead>

//                 <tbody>
//                   {records.map(r => (
//                     <tr key={r.recordId}>
//                       <td>{r.appointmentId}</td>
//                       <td>{r.diagnosis}</td>
//                       <td>{r.prescription}</td>
//                       <td>{r.notes}</td>
//                       <td>{r.followUpDate || "N/A"}</td>
//                     </tr>
//                   ))}
//                 </tbody>

//               </table>
//             </div>
//           </div>
//         )}
//       </div>
//     </DashboardLayout>
//   );
// }
import { useEffect, useState } from "react";
import API from "../../api/api";
import DashboardLayout from "../../layout/DashboardLayout";

export default function Billing() {

  const role = localStorage.getItem("role");
  const userId = localStorage.getItem("userId");
  const fullName = localStorage.getItem("fullName");

  const [patientId, setPatientId] = useState(null);
  const [bills, setBills] = useState([]);
  const [selectedBill, setSelectedBill] = useState(null);
  const [loading, setLoading] = useState(true);

  // FETCH PATIENT
  useEffect(() => {
    API.get(`/patients/user/${userId}`)
      .then(res => setPatientId(res.data.data.patientId));
  }, []);

  // FETCH BILLS
  useEffect(() => {
    if (!patientId) return;

    API.get(`/billing/patient/${patientId}`)
      .then(res => setBills(res.data.data))
      .finally(() => setLoading(false));
  }, [patientId]);

  // PAYMENT
  const handlePayment = async (method) => {

    await API.patch(`/billing/${selectedBill.billId}/pay?paymentMethod=${method}`);

    alert("✅ Payment Successful!");

    window.location.reload();
  };

  // PDF DOWNLOAD
  const downloadInvoice = (bill) => {

    const receiptNo = "REC-" + bill.billId.toString().padStart(5, "0");
    const gst = (bill.amount * 0.18).toFixed(2);
    const total = (Number(bill.amount) + Number(gst)).toFixed(2);

    const win = window.open("", "_blank");

    win.document.write(`
      <html>
      <head>
        <title>Receipt ${receiptNo}</title>
        <style>
          body { font-family: Arial; padding: 40px; }
          .header { text-align:center; }
          .logo { font-size: 28px; font-weight:bold; color:#0d6efd; }
          table { width:100%; border-collapse: collapse; margin-top:20px; }
          th, td { border:1px solid #ddd; padding:10px; }
          th { background:#f4f4f4; }
          .total { font-weight:bold; font-size:18px; }
        </style>
      </head>
      <body>

        <div class="header">
          <div class="logo">🏥 MediCare+ Hospital</div>
          <p>GSTIN: 27ABCDE1234F1Z5</p>
        </div>

        <hr/>

        <p><strong>Receipt No:</strong> ${receiptNo}</p>
        <p><strong>Patient:</strong> ${fullName}</p>
        <p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>

        <table>
          <tr>
            <th>Description</th>
            <th>Amount</th>
          </tr>
          <tr>
            <td>Consultation Fee</td>
            <td>₹${bill.amount}</td>
          </tr>
          <tr>
            <td>GST (18%)</td>
            <td>₹${gst}</td>
          </tr>
          <tr class="total">
            <td>Total</td>
            <td>₹${total}</td>
          </tr>
        </table>

        <br/><br/>
        <p>Payment Method: ${bill.paymentMethod}</p>
        <p>Status: ${bill.paymentStatus}</p>

        <br/><br/>
        <p>Thank you for choosing MediCare+</p>

      </body>
      </html>
    `);

    win.document.close();
    win.print();
  };

  return (
    <DashboardLayout role={role}>
      <div className="container">

        <h3 className="mb-4">💳 Billing Dashboard</h3>

        {loading ? (
          <div>Loading...</div>
        ) : bills.length === 0 ? (
          <div>No bills found</div>
        ) : (
          <table className="table table-bordered">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Method</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {bills.map(bill => (
                <tr key={bill.billId}>
                  <td>{bill.billId}</td>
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
                  <td>{bill.createdAt?.slice(0,10)}</td>
                  <td>

                    {bill.paymentStatus !== "PAID" && (
                      <>
                        <button
                          className="btn btn-success btn-sm me-2"
                          onClick={() => setSelectedBill(bill)}
                          data-bs-toggle="modal"
                          data-bs-target="#paymentModal"
                        >
                          Pay
                        </button>
                      </>
                    )}

                    {bill.paymentStatus === "PAID" && (
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => downloadInvoice(bill)}
                      >
                        Download Receipt
                      </button>
                    )}

                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* PAYMENT MODAL */}
        <div className="modal fade" id="paymentModal">
          <div className="modal-dialog">
            <div className="modal-content p-4">
              <h5>Select Payment Method</h5>

              <div className="d-grid gap-2 mt-3">
                <button className="btn btn-primary"
                  onClick={() => handlePayment("CARD")}>
                  💳 Credit / Debit Card
                </button>

                <button className="btn btn-success"
                  onClick={() => handlePayment("UPI")}>
                  📱 UPI
                </button>

                <button className="btn btn-warning"
                  onClick={() => handlePayment("CASH")}>
                  💵 Cash
                </button>

                <button className="btn btn-secondary"
                  onClick={() => handlePayment("INSURANCE")}>
                  🏥 Insurance
                </button>
              </div>

            </div>
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
}