// // import { useEffect, useState } from "react";
// // import API from "../../api/api";
// // import DashboardLayout from "../../layout/DashboardLayout";

// // export default function Billing() {

// //   const role = localStorage.getItem("role");
// //   const userId = localStorage.getItem("userId");
// //   const fullName = localStorage.getItem("fullName");

// //   const [patientId, setPatientId] = useState(null);
// //   const [bills, setBills] = useState([]);
// //   const [filteredBills, setFilteredBills] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [filterDate, setFilterDate] = useState("");

// //   // ================= FETCH PATIENT =================
// //   const fetchPatient = async () => {
// //     const res = await API.get(`/patients/user/${userId}`);
// //     setPatientId(res.data.data.patientId);
// //   };

// //   // ================= FETCH BILLS =================
// //   const fetchBills = async (id) => {
// //     try {
// //       const res = await API.get(`/billing/patient/${id}`);
// //       setBills(res.data.data);
// //       setFilteredBills(res.data.data);
// //     } catch (err) {
// //       console.error("Billing fetch error");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchPatient();
// //   }, []);

// //   useEffect(() => {
// //     if (patientId) fetchBills(patientId);
// //   }, [patientId]);

// //   // ================= PAYMENT =================
// //   const handlePayment = async (billId) => {
// //     const method = prompt("Enter Payment Method (CASH / CARD / UPI):", "CASH");
// //     if (!method) return;

// //     try {
// //       await API.patch(`/billing/${billId}/pay?paymentMethod=${method}`);
// //       fetchBills(patientId);
// //       alert("Payment successful!");
// //     } catch {
// //       alert("Payment failed!");
// //     }
// //   };

// //   // ================= DATE FILTER =================
// //   const handleFilter = () => {
// //     if (!filterDate) {
// //       setFilteredBills(bills);
// //       return;
// //     }

// //     const filtered = bills.filter(
// //       (bill) => bill.billDate?.startsWith(filterDate)
// //     );

// //     setFilteredBills(filtered);
// //   };

// //   // ================= DOWNLOAD INVOICE =================
// //   const downloadInvoice = (bill) => {

// //     const invoiceWindow = window.open("", "_blank");

// //     invoiceWindow.document.write(`
// //       <html>
// //       <head>
// //         <title>Invoice #${bill.billId}</title>
// //         <style>
// //           body { font-family: Arial; padding: 40px; }
// //           h2 { color: #0d6efd; }
// //           table { width: 100%; border-collapse: collapse; margin-top: 20px; }
// //           th, td { border: 1px solid #ddd; padding: 10px; }
// //           th { background: #f4f4f4; }
// //           .paid { color: green; font-weight: bold; }
// //           .pending { color: red; font-weight: bold; }
// //         </style>
// //       </head>
// //       <body>

// //         <h2>MediCare+ Hospital</h2>
// //         <hr/>

// //         <p><strong>Invoice ID:</strong> ${bill.billId}</p>
// //         <p><strong>Patient:</strong> ${fullName}</p>
// //         <p><strong>Appointment ID:</strong> ${bill.appointmentId}</p>
// //         <p><strong>Amount:</strong> ₹${bill.amount}</p>
// //         <p><strong>Status:</strong> 
// //           <span class="${bill.paymentStatus === "PAID" ? "paid" : "pending"}">
// //             ${bill.paymentStatus}
// //           </span>
// //         </p>
// //         <p><strong>Payment Method:</strong> ${bill.paymentMethod || "N/A"}</p>

// //         <br/><br/>
// //         <p>Thank you for choosing MediCare+</p>

// //       </body>
// //       </html>
// //     `);

// //     invoiceWindow.document.close();
// //     invoiceWindow.print();
// //   };

// //   const totalPaid = bills
// //     .filter((b) => b.paymentStatus === "PAID")
// //     .reduce((sum, b) => sum + Number(b.amount), 0);

// //   return (
// //     <DashboardLayout role={role}>
// //       <div className="container">

// //         <div className="card shadow-lg border-0">

// //           <div className="card-header bg-dark text-white d-flex justify-content-between">
// //             <h4>💳 Billing History</h4>
// //             <div>
// //               <strong>Total Paid: ₹{totalPaid}</strong>
// //             </div>
// //           </div>

// //           <div className="card-body">

// //             {/* DATE FILTER */}
// //             <div className="row mb-3">
// //               <div className="col-md-4">
// //                 <input
// //                   type="date"
// //                   className="form-control"
// //                   value={filterDate}
// //                   onChange={(e) => setFilterDate(e.target.value)}
// //                 />
// //               </div>
// //               <div className="col-md-2">
// //                 <button
// //                   className="btn btn-primary w-100"
// //                   onClick={handleFilter}
// //                 >
// //                   Filter
// //                 </button>
// //               </div>
// //             </div>

// //             {loading ? (
// //               <div className="text-center py-4">
// //                 <div className="spinner-border text-primary" />
// //               </div>
// //             ) : filteredBills.length === 0 ? (
// //               <div className="text-center py-5 text-muted">
// //                 <h5>No billing history found</h5>
// //               </div>
// //             ) : (
// //               <div className="table-responsive">

// //                 <table className="table table-bordered table-hover">
// //                   <thead className="table-dark">
// //                     <tr>
// //                       <th>Bill ID</th>
// //                       <th>Appointment ID</th>
// //                       <th>Amount</th>
// //                       <th>Status</th>
// //                       <th>Method</th>
// //                       <th>Actions</th>
// //                     </tr>
// //                   </thead>

// //                   <tbody>
// //                     {filteredBills.map((bill) => (
// //                       <tr key={bill.billId}>
// //                         <td>{bill.billId}</td>
// //                         <td>{bill.appointmentId}</td>
// //                         <td>₹{bill.amount}</td>

// //                         <td>
// //                           <span className={`badge ${
// //                             bill.paymentStatus === "PAID"
// //                               ? "bg-success"
// //                               : "bg-danger"
// //                           }`}>
// //                             {bill.paymentStatus}
// //                           </span>
// //                         </td>

// //                         <td>{bill.paymentMethod || "N/A"}</td>

// //                         <td>
// //                           {bill.paymentStatus !== "PAID" && (
// //                             <button
// //                               className="btn btn-success btn-sm me-2"
// //                               onClick={() => handlePayment(bill.billId)}
// //                             >
// //                               Pay
// //                             </button>
// //                           )}

// //                           <button
// //                             className="btn btn-secondary btn-sm"
// //                             onClick={() => downloadInvoice(bill)}
// //                           >
// //                             Download
// //                           </button>
// //                         </td>
// //                       </tr>
// //                     ))}
// //                   </tbody>

// //                 </table>

// //               </div>
// //             )}

// //           </div>
// //         </div>

// //       </div>
// //     </DashboardLayout>
// //   );
// // }
// import { useEffect, useState } from "react";
// import API from "../../api/api";
// import DashboardLayout from "../../layout/DashboardLayout";

// export default function Billing() {

//   const role = localStorage.getItem("role");
//   const userId = localStorage.getItem("userId");
//   const fullName = localStorage.getItem("fullName");

//   const [patientId, setPatientId] = useState(null);
//   const [bills, setBills] = useState([]);
//   const [filteredBills, setFilteredBills] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const [fromDate, setFromDate] = useState("");
//   const [toDate, setToDate] = useState("");
//   const [statusFilter, setStatusFilter] = useState("");

//   const [selectedBill, setSelectedBill] = useState(null);

//   // ================= FETCH PATIENT =================
//   useEffect(() => {
//     const fetchPatient = async () => {
//       const res = await API.get(`/patients/user/${userId}`);
//       setPatientId(res.data.data.patientId);
//     };
//     fetchPatient();
//   }, []);

//   // ================= FETCH BILLS =================
//   useEffect(() => {
//     if (!patientId) return;

//     const fetchBills = async () => {
//       try {
//         const res = await API.get(`/billing/patient/${patientId}`);
//         setBills(res.data.data);
//         setFilteredBills(res.data.data);
//       } catch (err) {
//         console.error("Billing fetch error");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchBills();
//   }, [patientId]);

//   // ================= FILTER =================
//   const applyFilters = () => {
//     let filtered = [...bills];

//     if (statusFilter) {
//       filtered = filtered.filter(
//         (b) => b.paymentStatus === statusFilter
//       );
//     }

//     if (fromDate) {
//       filtered = filtered.filter(
//         (b) => b.createdAt?.slice(0, 10) >= fromDate
//       );
//     }

//     if (toDate) {
//       filtered = filtered.filter(
//         (b) => b.createdAt?.slice(0, 10) <= toDate
//       );
//     }

//     setFilteredBills(filtered);
//   };

//   // ================= PAYMENT =================
//   const handlePayment = async (method) => {
//     if (!selectedBill) return;

//     await API.patch(
//       `/billing/${selectedBill.billId}/pay?paymentMethod=${method}`
//     );

//     alert("Payment Successful");
//     window.location.reload();
//   };

//   // ================= DOWNLOAD PDF =================
//   const downloadInvoice = (bill) => {
//     const win = window.open("", "_blank");

//     win.document.write(`
//       <html>
//       <head>
//         <title>Invoice #${bill.billId}</title>
//         <style>
//           body { font-family: Arial; padding:40px; }
//           h2 { color:#0d6efd; }
//           table { width:100%; border-collapse:collapse; margin-top:20px; }
//           th, td { border:1px solid #ddd; padding:10px; }
//           th { background:#f4f4f4; }
//           .paid { color:green; font-weight:bold; }
//           .pending { color:red; font-weight:bold; }
//         </style>
//       </head>
//       <body>
//         <h2>MediCare+ Hospital Invoice</h2>
//         <hr/>

//         <p><strong>Invoice ID:</strong> ${bill.billId}</p>
//         <p><strong>Patient:</strong> ${fullName}</p>
//         <p><strong>Amount:</strong> ₹${bill.amount}</p>
//         <p><strong>Status:</strong>
//           <span class="${bill.paymentStatus === "PAID" ? "paid" : "pending"}">
//             ${bill.paymentStatus}
//           </span>
//         </p>
//         <p><strong>Payment Method:</strong> ${bill.paymentMethod || "N/A"}</p>

//         <br/><br/>
//         <p>Thank you for choosing MediCare+</p>
//       </body>
//       </html>
//     `);

//     win.document.close();
//     win.print();
//   };

//   // ================= SUMMARY =================
//   const totalAmount = bills.reduce((sum, b) => sum + Number(b.amount), 0);
//   const totalPaid = bills
//     .filter((b) => b.paymentStatus === "PAID")
//     .reduce((sum, b) => sum + Number(b.amount), 0);
//   const totalPending = totalAmount - totalPaid;

//   return (
//     <DashboardLayout role={role}>
//       <div className="container-fluid">

//         <h3 className="mb-4 fw-bold">💳 Billing Dashboard</h3>

//         {/* SUMMARY CARDS */}
//         <div className="row g-4 mb-4">
//           <SummaryCard title="Total Bills" value={bills.length} color="dark" />
//           <SummaryCard title="Total Amount" value={`₹ ${totalAmount}`} color="primary" />
//           <SummaryCard title="Paid Amount" value={`₹ ${totalPaid}`} color="success" />
//           <SummaryCard title="Pending Amount" value={`₹ ${totalPending}`} color="danger" />
//         </div>

//         {/* FILTER SECTION */}
//         <div className="card shadow p-4 mb-4">
//           <div className="row g-3">
//             <div className="col-md-3">
//               <input type="date" className="form-control"
//                 value={fromDate}
//                 onChange={(e) => setFromDate(e.target.value)} />
//             </div>

//             <div className="col-md-3">
//               <input type="date" className="form-control"
//                 value={toDate}
//                 onChange={(e) => setToDate(e.target.value)} />
//             </div>

//             <div className="col-md-3">
//               <select className="form-control"
//                 value={statusFilter}
//                 onChange={(e) => setStatusFilter(e.target.value)}>
//                 <option value="">All Status</option>
//                 <option value="PAID">Paid</option>
//                 <option value="PENDING">Pending</option>
//               </select>
//             </div>

//             <div className="col-md-3">
//               <button className="btn btn-primary w-100" onClick={applyFilters}>
//                 Apply Filter
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* TABLE */}
//         <div className="card shadow p-4">

//           {loading ? (
//             <div className="text-center py-5">
//               <div className="spinner-border text-primary"></div>
//             </div>
//           ) : filteredBills.length === 0 ? (
//             <div className="text-center text-muted py-5">
//               <h5>No billing records found</h5>
//             </div>
//           ) : (
//             <div className="table-responsive">
//               <table className="table table-hover">
//                 <thead className="table-dark">
//                   <tr>
//                     <th>ID</th>
//                     <th>Amount</th>
//                     <th>Status</th>
//                     <th>Method</th>
//                     <th>Date</th>
//                     <th>Actions</th>
//                   </tr>
//                 </thead>

//                 <tbody>
//                   {filteredBills.map((bill) => (
//                     <tr key={bill.billId}>
//                       <td>{bill.billId}</td>
//                       <td>₹{bill.amount}</td>

//                       <td>
//                         <span className={`badge ${
//                           bill.paymentStatus === "PAID"
//                             ? "bg-success"
//                             : "bg-danger"
//                         }`}>
//                           {bill.paymentStatus}
//                         </span>
//                       </td>

//                       <td>{bill.paymentMethod || "N/A"}</td>
//                       <td>{bill.createdAt?.slice(0,10)}</td>

//                       <td>
//                         {bill.paymentStatus !== "PAID" && (
//                           <button
//                             className="btn btn-success btn-sm me-2"
//                             onClick={() => setSelectedBill(bill)}
//                             data-bs-toggle="modal"
//                             data-bs-target="#paymentModal"
//                           >
//                             Pay
//                           </button>
//                         )}

//                         <button
//                           className="btn btn-secondary btn-sm"
//                           onClick={() => downloadInvoice(bill)}
//                         >
//                           PDF
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>

//               </table>
//             </div>
//           )}
//         </div>

//         {/* PAYMENT MODAL */}
//         <div className="modal fade" id="paymentModal">
//           <div className="modal-dialog">
//             <div className="modal-content p-4">
//               <h5>Select Payment Method</h5>
//               <div className="d-flex gap-3 mt-3">
//                 <button className="btn btn-primary"
//                   onClick={() => handlePayment("CARD")}>
//                   Card
//                 </button>
//                 <button className="btn btn-success"
//                   onClick={() => handlePayment("UPI")}>
//                   UPI
//                 </button>
//                 <button className="btn btn-warning"
//                   onClick={() => handlePayment("CASH")}>
//                   Cash
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>

//       </div>
//     </DashboardLayout>
//   );
// }

// function SummaryCard({ title, value, color }) {
//   return (
//     <div className="col-md-3">
//       <div className={`card bg-${color} text-white p-4 text-center shadow-lg`}>
//         <h4>{value}</h4>
//         <p className="mb-0">{title}</p>
//       </div>
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import API from "../../api/api";
import DashboardLayout from "../../layout/DashboardLayout";

export default function Billing() {

  const role = localStorage.getItem("role");
  const userId = localStorage.getItem("userId");

  const [patientId, setPatientId] = useState(null);
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);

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

  const handlePayment = async (billId, method) => {
    await API.patch(`/billing/${billId}/pay?paymentMethod=${method}`);
    fetchBills(patientId);
  };

  return (
    <DashboardLayout role={role}>
      <div className="container-fluid">

        <h3 className="mb-4 fw-bold">💳 Billing Dashboard</h3>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary"></div>
          </div>
        ) : bills.length === 0 ? (
          <div className="text-center py-5 text-muted">
            No billing records found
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
                          <>
                            <button
                              className="btn btn-success btn-sm me-2"
                              onClick={() => handlePayment(b.billId, "CARD")}
                            >
                              Pay
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}