// import { useEffect, useState } from "react";
// import API from "../../api/api";
// import DashboardLayout from "../../layout/DashboardLayout";

// export default function Billing() {

//   const role = localStorage.getItem("role");
//   const userId = localStorage.getItem("userId");

//   const [patientId, setPatientId] = useState(null);
//   const [bills, setBills] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const fetchPatient = async () => {
//     const res = await API.get(`/patients/user/${userId}`);
//     setPatientId(res.data.data.patientId);
//   };

//   const fetchBills = async (id) => {
//     const res = await API.get(`/billing/patient/${id}`);
//     setBills(res.data.data);
//     setLoading(false);
//   };

//   useEffect(() => { fetchPatient(); }, []);
//   useEffect(() => { if (patientId) fetchBills(patientId); }, [patientId]);

//   const handlePayment = async (billId, method) => {
//     await API.patch(`/billing/${billId}/pay?paymentMethod=${method}`);
//     fetchBills(patientId);
//   };

//   return (
//     <DashboardLayout role={role}>
//       <div className="container-fluid">

//         <h3 className="mb-4 fw-bold">💳 Billing Dashboard</h3>

//         {loading ? (
//           <div className="text-center py-5">
//             <div className="spinner-border text-primary"></div>
//           </div>
//         ) : bills.length === 0 ? (
//           <div className="text-center py-5 text-muted">
//             No billing records found
//           </div>
//         ) : (
//           <div className="card shadow p-4">
//             <div className="table-responsive">
//               <table className="table table-hover">
//                 <thead className="table-dark">
//                   <tr>
//                     <th>ID</th>
//                     <th>Amount</th>
//                     <th>Status</th>
//                     <th>Method</th>
//                     <th>Date</th>
//                     <th>Action</th>
//                   </tr>
//                 </thead>

//                 <tbody>
//                   {bills.map(b => (
//                     <tr key={b.billId}>
//                       <td>{b.billId}</td>
//                       <td>₹{b.amount}</td>
//                       <td>
//                         <span className={`badge ${
//                           b.paymentStatus === "PAID"
//                             ? "bg-success"
//                             : "bg-danger"
//                         }`}>
//                           {b.paymentStatus}
//                         </span>
//                       </td>
//                       <td>{b.paymentMethod || "N/A"}</td>
//                       <td>{b.createdAt?.slice(0,10)}</td>
//                       <td>
//                         {b.paymentStatus !== "PAID" && (
//                           <>
//                             <button
//                               className="btn btn-success btn-sm me-2"
//                               onClick={() => handlePayment(b.billId, "CARD")}
//                             >
//                               Pay
//                             </button>
//                           </>
//                         )}
//                       </td>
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
import { addNotification } from "../../utils/notificationService";


export default function Billing() {

  const role = localStorage.getItem("role");
  const userId = localStorage.getItem("userId");

  const [patientId, setPatientId] = useState(null);
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const [selectedBillId, setSelectedBillId] = useState(null);
  const [selectedMethod, setSelectedMethod] = useState("CARD");
  const [processing, setProcessing] = useState(false);

  const fetchPatient = async () => {
    const res = await API.get(`/patients/user/${userId}`);
    setPatientId(res.data.data.patientId);
  };

  const fetchBills = async (id) => {
    const res = await API.get(`/billing/patient/${id}`);
    setBills(res.data.data);
    setLoading(false);
  };

  useEffect(() => { fetchPatient(); }, []);
  useEffect(() => { if (patientId) fetchBills(patientId); }, [patientId]);

  const openConfirmModal = (billId) => {
    setSelectedBillId(billId);
    setSelectedMethod("CARD"); // default
    setShowConfirmModal(true);
  };

  const handlePayment = async () => {
    try {
      setProcessing(true);
      await API.patch(
        `/billing/${selectedBillId}/pay?paymentMethod=${selectedMethod}`
      );
      addNotification(
      userId,
      "💳 Payment successful.",
      "PAYMENT"
    );
      setShowConfirmModal(false);
      setShowSuccessModal(true);
      fetchBills(patientId);

    } catch (error) {
      alert("Payment Failed!");
    } finally {
      setProcessing(false);
    }
  };
  return (
    <DashboardLayout role={role}>
      <div className="container-fluid">

        <h3 className="mb-4 fw-bold">💳 Billing Dashboard</h3>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary"></div>
          </div>
        ) : (
          <div className="card shadow p-4">
            <div className="table-responsive">
              <table className="table table-hover">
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
                  {bills.map(b => (
                    <tr key={b.billId}>
                      <td>{b.billId}</td>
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
                      <td>{b.paymentMethod || "N/A"}</td>
                      <td>{b.createdAt?.slice(0,10)}</td>
                      <td>
                        {b.paymentStatus !== "PAID" && (
                          <button
                            className="btn btn-success btn-sm"
                            onClick={() => openConfirmModal(b.billId)}
                          >
                            Pay
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          </div>
        )}

        {/* ✅ Confirmation Modal With Payment Method */}
        {showConfirmModal && (
          <div className="modal show fade d-block">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">

                <div className="modal-header">
                  <h5 className="modal-title">Confirm Payment</h5>
                  <button
                    className="btn-close"
                    onClick={() => setShowConfirmModal(false)}
                  ></button>
                </div>

                <div className="modal-body">

                  <p>Select Payment Method:</p>

                  <select
                    className="form-select mb-3"
                    value={selectedMethod}
                    onChange={(e) => setSelectedMethod(e.target.value)}
                  >
                    <option value="CARD">Card</option>
                    <option value="CASH">Cash</option>
                    <option value="UPI">UPI</option>
                  </select>

                  <p>Are you sure you want to proceed?</p>

                </div>

                <div className="modal-footer">
                  <button
                    className="btn btn-secondary"
                    onClick={() => setShowConfirmModal(false)}
                  >
                    Cancel
                  </button>

                  <button
                    className="btn btn-success"
                    onClick={handlePayment}
                    disabled={processing}
                  >
                    {processing ? "Processing..." : "Confirm Payment"}
                  </button>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* ✅ Success Modal */}
        {showSuccessModal && (
          <div className="modal show fade d-block">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">

                <div className="modal-header bg-success text-white">
                  <h5 className="modal-title">Payment Successful</h5>
                  <button
                    className="btn-close btn-close-white"
                    onClick={() => setShowSuccessModal(false)}
                  ></button>
                </div>

                <div className="modal-body text-center">
                  <h5>✅ Payment Completed Successfully!</h5>
                </div>

                <div className="modal-footer">
                  <button
                    className="btn btn-success"
                    onClick={() => setShowSuccessModal(false)}
                  >
                    OK
                  </button>
                </div>

              </div>
            </div>
          </div>
        )}

      </div>
    </DashboardLayout>
  );
}