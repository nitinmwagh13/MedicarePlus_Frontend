// import { useEffect, useState } from "react";
// import API from "../../api/api";
// import DashboardLayout from "../../layout/DashboardLayout";

// export default function SystemControl() {

//   const role = localStorage.getItem("role");
//   const [stats, setStats] = useState(null);

//   useEffect(() => {
//     fetchStats();
//   }, []);

//   const fetchStats = async () => {
//     const res = await API.get("/super-admin/dashboard-stats");
//     setStats(res.data.data);
//   };

//   const toggleDoctors = async (status) => {
//     await API.put(`/super-admin/toggle-doctors?active=${status}`);
//     alert("Doctor status updated successfully");
//     fetchStats();
//   };

//   if (!stats) return <h4>Loading System Control...</h4>;

//   return (
//     <DashboardLayout role={role}>
//       <div className="container-fluid">

//         <h2 className="mb-4 fw-bold">System Control Panel</h2>

//         {/* ================= SYSTEM HEALTH ================= */}
//         <div className="row g-4">

//           <ControlCard title="Total Users" value={stats.totalUsers} color="dark" />
//           <ControlCard title="Active Doctors" value={stats.totalDoctors} color="primary" />
//           <ControlCard title="Total Appointments" value={stats.totalAppointments} color="warning" />
//           <ControlCard title="Total Revenue" value={`₹ ${stats.totalRevenue}`} color="success" />

//         </div>

//         {/* ================= ACTION BUTTONS ================= */}
//         <div className="card shadow-lg mt-5 p-4">

//           <h4>System Actions</h4>

//           <div className="d-flex gap-3 mt-4">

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

//           </div>

//         </div>

//       </div>
//     </DashboardLayout>
//   );
// }

// function ControlCard({ title, value, color }) {
//   return (
//     <div className="col-md-3">
//       <div className={`card bg-${color} text-white text-center p-4 shadow`}>
//         <h4>{value}</h4>
//         <p>{title}</p>
//       </div>
//     </div>
//   );
// }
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