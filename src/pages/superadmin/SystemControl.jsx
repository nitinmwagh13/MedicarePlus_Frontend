
import { useEffect, useState } from "react";
import API from "../../api/api";
import DashboardLayout from "../../layout/DashboardLayout";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  LineChart,
  Line
} from "recharts";

export default function SystemControl() {

  const role = localStorage.getItem("role");
  const [stats, setStats] = useState(null);
  const [maintenance, setMaintenance] = useState(false);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    const res = await API.get("/super-admin/dashboard-stats");
    setStats(res.data.data);
  };

  const toggleDoctors = async (status) => {
    await API.put(`/super-admin/toggle-doctors?active=${status}`);
    alert("Doctor status updated");
    fetchStats();
  };

  const toggleMaintenance = () => {
    setMaintenance(!maintenance);
    alert(`Maintenance Mode ${!maintenance ? "Enabled" : "Disabled"}`);
  };

  if (!stats) return <h4>Loading Enterprise System...</h4>;

  const appointmentChart = [
    { name: "Pending", value: stats.pendingAppointments },
    { name: "Completed", value: stats.completedAppointments },
    { name: "Cancelled", value: stats.cancelledAppointments }
  ];

  const revenueChart = [
    { name: "Revenue", value: stats.totalRevenue }
  ];

  const COLORS = ["#ffc107", "#28a745", "#dc3545"];

  return (
    <DashboardLayout role={role}>
      <div className="container-fluid">

        <h2 className="fw-bold mb-4">Enterprise System Control</h2>

        {/* ================= TOP METRICS ================= */}
        <div className="row g-4">
          <MetricCard title="Total Users" value={stats.totalUsers} color="dark" />
          <MetricCard title="Active Doctors" value={stats.totalDoctors} color="primary" />
          <MetricCard title="Total Appointments" value={stats.totalAppointments} color="warning" />
          <MetricCard title="Total Revenue" value={`₹ ${stats.totalRevenue}`} color="success" />
        </div>

        {/* ================= CHART SECTION ================= */}
        <div className="row mt-5">

          {/* APPOINTMENT STATUS PIE */}
          <div className="col-md-6">
            <div className="card shadow p-4">
              <h5>Appointment Status Breakdown</h5>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={appointmentChart}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    dataKey="value"
                    label
                  >
                    {appointmentChart.map((entry, index) => (
                      <Cell key={index} fill={COLORS[index]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* REVENUE LINE CHART */}
          <div className="col-md-6">
            <div className="card shadow p-4">
              <h5>Revenue Analytics</h5>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={revenueChart}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="value" stroke="#007bff" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* ================= SYSTEM ACTIONS ================= */}
        <div className="card shadow-lg mt-5 p-4">
          <h4>System Actions</h4>

          <div className="d-flex gap-3 flex-wrap mt-4">

            <button
              className="btn btn-success"
              onClick={() => toggleDoctors(true)}
            >
              Activate All Doctors
            </button>

            <button
              className="btn btn-danger"
              onClick={() => toggleDoctors(false)}
            >
              Deactivate All Doctors
            </button>

            <button
              className={`btn ${maintenance ? "btn-warning" : "btn-secondary"}`}
              onClick={toggleMaintenance}
            >
              {maintenance ? "Disable" : "Enable"} Maintenance Mode
            </button>

          </div>
        </div>

      </div>
    </DashboardLayout>
  );
}

function MetricCard({ title, value, color }) {
  return (
    <div className="col-md-3">
      <div className={`card bg-${color} text-white text-center p-4 shadow-lg`}>
        <h3 className="fw-bold">{value}</h3>
        <p className="mb-0">{title}</p>
      </div>
    </div>
  );
}
// import { useEffect, useState } from "react";
// import API from "../../api/api";
// import DashboardLayout from "../../layout/DashboardLayout";

// import {
//   PieChart,
//   Pie,
//   Cell,
//   Tooltip,
//   ResponsiveContainer,
//   LineChart,
//   Line,
//   CartesianGrid,
//   XAxis,
//   YAxis,
//   Legend
// } from "recharts";

// export default function SystemControl() {

//   const role = localStorage.getItem("role");

//   const [stats, setStats] = useState(null);
//   const [maintenance, setMaintenance] = useState(false);
//   const [loading, setLoading] = useState(true);

//   // Pagination state (for logs demo)
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 5;

//   useEffect(() => {
//     fetchStats();
//   }, []);

//   const fetchStats = async () => {
//     try {
//       setLoading(true);
//       const res = await API.get("/super-admin/dashboard-stats");
//       setStats(res.data.data);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const toggleDoctors = async (status) => {
//     await API.put(`/super-admin/toggle-doctors?active=${status}`);
//     alert("Doctor status updated successfully");
//     fetchStats();
//   };

//   const toggleMaintenance = () => {
//     setMaintenance(!maintenance);
//   };

//   if (loading) {
//     return (
//       <DashboardLayout role={role}>
//         <div className="text-center p-5">
//           <div className="spinner-border text-primary"></div>
//         </div>
//       </DashboardLayout>
//     );
//   }

//   if (!stats) return null;

//   const appointmentChart = [
//     { name: "Pending", value: stats.pendingAppointments },
//     { name: "Completed", value: stats.completedAppointments },
//     { name: "Cancelled", value: stats.cancelledAppointments }
//   ];

//   const revenueChart = [
//     { name: "Revenue", value: stats.totalRevenue }
//   ];

//   const COLORS = ["#ffc107", "#28a745", "#dc3545"];

//   return (
//     <DashboardLayout role={role}>
//       <div className="container-fluid px-4">

//         {/* HEADER */}
//         <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
//           <h2 className="fw-bold">Enterprise System Control</h2>
//           <button className="btn btn-outline-primary btn-sm" onClick={fetchStats}>
//             🔄 Refresh
//           </button>
//         </div>

//         {/* ================= METRIC CARDS ================= */}
//         <div className="row g-4">

//           <MetricCard title="Total Users" value={stats.totalUsers} color="dark" />
//           <MetricCard title="Active Doctors" value={stats.totalDoctors} color="primary" />
//           <MetricCard title="Appointments" value={stats.totalAppointments} color="warning" />
//           <MetricCard title="Revenue" value={`₹ ${stats.totalRevenue}`} color="success" />

//         </div>

//         {/* ================= CHART SECTION ================= */}
//         <div className="row g-4 mt-4">

//           {/* Appointment Pie */}
//           <div className="col-lg-6 col-12">
//             <div className="card shadow-sm p-4 h-100">
//               <h5 className="mb-3">Appointment Status</h5>
//               <ResponsiveContainer width="100%" height={300}>
//                 <PieChart>
//                   <Pie
//                     data={appointmentChart}
//                     dataKey="value"
//                     outerRadius={100}
//                     label
//                   >
//                     {appointmentChart.map((entry, index) => (
//                       <Cell key={index} fill={COLORS[index]} />
//                     ))}
//                   </Pie>
//                   <Tooltip />
//                   <Legend />
//                 </PieChart>
//               </ResponsiveContainer>
//             </div>
//           </div>

//           {/* Revenue Line */}
//           <div className="col-lg-6 col-12">
//             <div className="card shadow-sm p-4 h-100">
//               <h5 className="mb-3">Revenue Analytics</h5>
//               <ResponsiveContainer width="100%" height={300}>
//                 <LineChart data={revenueChart}>
//                   <CartesianGrid strokeDasharray="3 3" />
//                   <XAxis dataKey="name" />
//                   <YAxis />
//                   <Tooltip />
//                   <Line
//                     type="monotone"
//                     dataKey="value"
//                     stroke="#0d6efd"
//                     strokeWidth={3}
//                   />
//                 </LineChart>
//               </ResponsiveContainer>
//             </div>
//           </div>

//         </div>

//         {/* ================= SYSTEM ACTIONS ================= */}
//         <div className="card shadow-lg mt-5 p-4">
//           <h4 className="mb-4">System Actions</h4>

//           <div className="d-flex gap-3 flex-wrap">

//             <button
//               className="btn btn-success"
//               onClick={() => toggleDoctors(true)}
//             >
//               Activate All Doctors
//             </button>

//             <button
//               className="btn btn-danger"
//               onClick={() => toggleDoctors(false)}
//             >
//               Deactivate All Doctors
//             </button>

//             <button
//               className={`btn ${maintenance ? "btn-warning" : "btn-secondary"}`}
//               onClick={toggleMaintenance}
//             >
//               {maintenance ? "Disable" : "Enable"} Maintenance Mode
//             </button>

//           </div>
//         </div>

//         {/* ================= PAGINATION SECTION ================= */}
//         <div className="card shadow-sm p-4 mt-5">
//           <h5 className="mb-3">System Activity Logs</h5>

//           <ul className="list-group">
//             {Array.from({ length: 25 })
//               .slice(
//                 (currentPage - 1) * itemsPerPage,
//                 currentPage * itemsPerPage
//               )
//               .map((_, index) => (
//                 <li key={index} className="list-group-item">
//                   Activity Log #{(currentPage - 1) * itemsPerPage + index + 1}
//                 </li>
//               ))}
//           </ul>

//           <Pagination
//             totalItems={25}
//             itemsPerPage={itemsPerPage}
//             currentPage={currentPage}
//             setCurrentPage={setCurrentPage}
//           />
//         </div>

//       </div>
//     </DashboardLayout>
//   );
// }

// /* ================= METRIC CARD ================= */
// function MetricCard({ title, value, color }) {
//   return (
//     <div className="col-xl col-lg-6 col-md-6 col-12">
//       <div className={`card bg-${color} text-white shadow-sm border-0`}>
//         <div className="card-body text-center py-4">
//           <h3 className="fw-bold">{value}</h3>
//           <p className="mb-0">{title}</p>
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ================= PAGINATION ================= */
// function Pagination({ totalItems, itemsPerPage, currentPage, setCurrentPage }) {

//   const totalPages = Math.ceil(totalItems / itemsPerPage);

//   return (
//     <div className="d-flex justify-content-center mt-3">
//       <nav>
//         <ul className="pagination pagination-sm">

//           <li className={`page-item ${currentPage === 1 && "disabled"}`}>
//             <button
//               className="page-link"
//               onClick={() => setCurrentPage(currentPage - 1)}
//             >
//               Prev
//             </button>
//           </li>

//           {[...Array(totalPages)].map((_, index) => (
//             <li
//               key={index}
//               className={`page-item ${currentPage === index + 1 && "active"}`}
//             >
//               <button
//                 className="page-link"
//                 onClick={() => setCurrentPage(index + 1)}
//               >
//                 {index + 1}
//               </button>
//             </li>
//           ))}

//           <li className={`page-item ${currentPage === totalPages && "disabled"}`}>
//             <button
//               className="page-link"
//               onClick={() => setCurrentPage(currentPage + 1)}
//             >
//               Next
//             </button>
//           </li>

//         </ul>
//       </nav>
//     </div>
//   );
// }