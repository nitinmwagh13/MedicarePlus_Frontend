
// // import { useEffect, useState } from "react";
// // import API from "../../api/api";
// // import DashboardLayout from "../../layout/DashboardLayout";

// // import {
// //   BarChart,
// //   Bar,
// //   XAxis,
// //   YAxis,
// //   Tooltip,
// //   CartesianGrid,
// //   PieChart,
// //   Pie,
// //   Cell,
// //   ResponsiveContainer
// // } from "recharts";

// // export default function SuperAdminDashboard() {

// //   const role = localStorage.getItem("role");
// //   const [stats, setStats] = useState(null);

// //   useEffect(() => {
// //     fetchStats();
// //   }, []);

// //   const fetchStats = async () => {
// //     try {
// //       const res = await API.get("/super-admin/dashboard-stats");
// //       setStats(res.data.data);
// //     } catch (error) {
// //       console.error("Dashboard Error:", error);
// //     }
// //   };

// //   if (!stats) return <h4>Loading Super Admin Dashboard...</h4>;

// //   // ===== CHART DATA =====
// //   const userChartData = [
// //     { name: "Doctors", value: stats.totalDoctors },
// //     { name: "Patients", value: stats.totalPatients },
// //     { name: "Admins", value: stats.totalUsers - stats.totalDoctors - stats.totalPatients }
// //   ];

// //   const appointmentChartData = [
// //     { name: "Appointments", value: stats.totalAppointments }
// //   ];

// //   const COLORS = ["#0088FE", "#00C49F", "#FFBB28"];

// //   return (
// //     <DashboardLayout role={role}>
// //       <div className="container-fluid">

// //         <h2 className="mb-4 fw-bold">Super Admin Dashboard</h2>

// //         {/* ================= STAT CARDS ================= */}
// //         <div className="row g-4">

// //           <StatCard title="Total Users" value={stats.totalUsers} color="dark" />
// //           <StatCard title="Total Doctors" value={stats.totalDoctors} color="primary" />
// //           <StatCard title="Total Patients" value={stats.totalPatients} color="success" />
// //           <StatCard title="Total Appointments" value={stats.totalAppointments} color="warning" />
// //           <StatCard title="Total Revenue" value={`₹ ${stats.totalRevenue}`} color="danger" />

// //         </div>

// //         {/* ================= CHART SECTION ================= */}
// //         <div className="row mt-5">

// //           {/* BAR CHART */}
// //           <div className="col-md-6">
// //             <div className="card shadow p-4">
// //               <h5>User Distribution</h5>

// //               <ResponsiveContainer width="100%" height={300}>
// //                 <BarChart data={userChartData}>
// //                   <CartesianGrid strokeDasharray="3 3" />
// //                   <XAxis dataKey="name" />
// //                   <YAxis />
// //                   <Tooltip />
// //                   <Bar dataKey="value" fill="#007bff" />
// //                 </BarChart>
// //               </ResponsiveContainer>

// //             </div>
// //           </div>

// //           {/* PIE CHART */}
// //           <div className="col-md-6">
// //             <div className="card shadow p-4">
// //               <h5>User Role Breakdown</h5>

// //               <ResponsiveContainer width="100%" height={300}>
// //                 <PieChart>
// //                   <Pie
// //                     data={userChartData}
// //                     cx="50%"
// //                     cy="50%"
// //                     outerRadius={100}
// //                     dataKey="value"
// //                     label
// //                   >
// //                     {userChartData.map((entry, index) => (
// //                       <Cell key={`cell-${index}`} fill={COLORS[index]} />
// //                     ))}
// //                   </Pie>
// //                   <Tooltip />
// //                 </PieChart>
// //               </ResponsiveContainer>

// //             </div>
// //           </div>

// //         </div>

// //       </div>
// //     </DashboardLayout>
// //   );
// // }

// // // ================= STAT CARD COMPONENT =================
// // function StatCard({ title, value, color }) {
// //   return (
// //     <div className="col-md-2">
// //       <div className={`card bg-${color} text-white text-center p-4 shadow-lg`}>
// //         <h3 className="fw-bold">{value}</h3>
// //         <p className="mb-0">{title}</p>
// //       </div>
// //     </div>
// //   );
// // }
// import { useEffect, useState } from "react";
// import API from "../../api/api";

// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   CartesianGrid,
//   PieChart,
//   Pie,
//   Cell,
//   ResponsiveContainer
// } from "recharts";

// export default function SuperAdminDashboard() {

//   const [stats, setStats] = useState(null);

//   useEffect(() => {
//     fetchStats();
//   }, []);

//   const fetchStats = async () => {
//     const res = await API.get("/super-admin/dashboard-stats");
//     setStats(res.data.data);
//   };

//   if (!stats) return <h4>Loading...</h4>;

//   const userChartData = [
//     { name: "Doctors", value: stats.totalDoctors },
//     { name: "Patients", value: stats.totalPatients },
//     { name: "Admins", value: stats.totalUsers - stats.totalDoctors - stats.totalPatients }
//   ];

//   const COLORS = ["#0088FE", "#00C49F", "#FFBB28"];

//   return (
//     <div className="container-fluid">

//       <h2 className="mb-4 fw-bold">Super Admin Dashboard</h2>

//       <div className="row g-4">

//         <StatCard title="Total Users" value={stats.totalUsers} color="dark" />
//         <StatCard title="Total Doctors" value={stats.totalDoctors} color="primary" />
//         <StatCard title="Total Patients" value={stats.totalPatients} color="success" />
//         <StatCard title="Total Appointments" value={stats.totalAppointments} color="warning" />
//         <StatCard title="Total Revenue" value={`₹ ${stats.totalRevenue}`} color="danger" />

//       </div>

//       <div className="row mt-5">

//         <div className="col-md-6">
//           <div className="card shadow p-4">
//             <h5>User Distribution</h5>
//             <ResponsiveContainer width="100%" height={300}>
//               <BarChart data={userChartData}>
//                 <CartesianGrid strokeDasharray="3 3" />
//                 <XAxis dataKey="name" />
//                 <YAxis />
//                 <Tooltip />
//                 <Bar dataKey="value" fill="#007bff" />
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//         <div className="col-md-6">
//           <div className="card shadow p-4">
//             <h5>User Role Breakdown</h5>
//             <ResponsiveContainer width="100%" height={300}>
//               <PieChart>
//                 <Pie
//                   data={userChartData}
//                   cx="50%"
//                   cy="50%"
//                   outerRadius={100}
//                   dataKey="value"
//                   label
//                 >
//                   {userChartData.map((entry, index) => (
//                     <Cell key={index} fill={COLORS[index]} />
//                   ))}
//                 </Pie>
//                 <Tooltip />
//               </PieChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//       </div>

//     </div>
//   );
// }

// function StatCard({ title, value, color }) {
//   return (
//     <div className="col-md-2">
//       <div className={`card bg-${color} text-white text-center p-4 shadow-lg`}>
//         <h3>{value}</h3>
//         <p>{title}</p>
//       </div>
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import API from "../../api/api";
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
  Legend
} from "recharts";

export default function SuperAdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await API.get("/super-admin/dashboard-stats");
      setStats(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  if (!stats) return <div className="p-4">Loading Dashboard...</div>;

  const chartData = [
    { name: "Doctors", value: stats.totalDoctors },
    { name: "Patients", value: stats.totalPatients },
    {
      name: "Admins",
      value:
        stats.totalUsers -
        stats.totalDoctors -
        stats.totalPatients
    }
  ];

  const COLORS = ["#0d6efd", "#198754", "#ffc107"];

  return (
    <div className="container-fluid">

      <h3 className="fw-bold mb-4">Super Admin Dashboard</h3>

      {/* STAT CARDS */}
      <div className="row g-4 mb-4">

        <DashboardCard title="Total Users" value={stats.totalUsers} bg="dark" />
        <DashboardCard title="Doctors" value={stats.totalDoctors} bg="primary" />
        <DashboardCard title="Patients" value={stats.totalPatients} bg="success" />
        <DashboardCard title="Appointments" value={stats.totalAppointments} bg="warning" />
        <DashboardCard title="Revenue" value={`₹ ${stats.totalRevenue}`} bg="danger" />

      </div>

      {/* CHART SECTION */}
      <div className="row g-4">

        <div className="col-lg-6">
          <div className="card shadow-sm p-4 h-100">
            <h5 className="mb-3">User Distribution</h5>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#0d6efd" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card shadow-sm p-4 h-100">
            <h5 className="mb-3">Role Breakdown</h5>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                  label
                >
                  {chartData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
}

function DashboardCard({ title, value, bg }) {
  return (
    <div className="col-xl col-lg-4 col-md-6">
      <div className={`card text-white bg-${bg} shadow-sm h-100`}>
        <div className="card-body text-center">
          <h4 className="fw-bold">{value}</h4>
          <p className="mb-0">{title}</p>
        </div>
      </div>
    </div>
  );
}