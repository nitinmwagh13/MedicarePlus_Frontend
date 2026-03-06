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
//   ResponsiveContainer,
//   Legend
// } from "recharts";

// export default function SuperAdminDashboard() {

//   const [stats, setStats] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // Pagination State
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
//       console.error("Dashboard error:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="text-center p-5">
//         <div className="spinner-border text-primary"></div>
//       </div>
//     );
//   }

//   if (!stats) return null;

//   const chartData = [
//     { name: "Doctors", value: stats.totalDoctors },
//     { name: "Patients", value: stats.totalPatients },
//     {
//       name: "Admins",
//       value:
//         stats.totalUsers -
//         stats.totalDoctors -
//         stats.totalPatients
//     }
//   ];

//   const COLORS = ["#0d6efd", "#198754", "#ffc107"];

//   return (
//     <div className="container-fluid px-4">

//       {/* HEADER */}
//       <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap">
//         <h3 className="fw-bold mb-2">Super Admin Dashboard</h3>
//         <button className="btn btn-outline-primary btn-sm" onClick={fetchStats}>
//           🔄 Refresh
//         </button>
//       </div>

//       {/* ================= STAT CARDS ================= */}
//       <div className="row g-4 mb-4">

//         <DashboardCard title="Total Users" value={stats.totalUsers} color="dark" />
//         <DashboardCard title="Doctors" value={stats.totalDoctors} color="primary" />
//         <DashboardCard title="Patients" value={stats.totalPatients} color="success" />
//         <DashboardCard title="Appointments" value={stats.totalAppointments} color="warning" />
//         <DashboardCard title="Revenue" value={`₹ ${stats.totalRevenue}`} color="danger" />

//       </div>

//       {/* ================= CHART SECTION ================= */}
//       <div className="row g-4">

//         <div className="col-lg-6 col-12">
//           <div className="card shadow-sm p-4 h-100">
//             <h5 className="mb-3">User Distribution</h5>
//             <ResponsiveContainer width="100%" height={300}>
//               <BarChart data={chartData}>
//                 <CartesianGrid strokeDasharray="3 3" />
//                 <XAxis dataKey="name" />
//                 <YAxis />
//                 <Tooltip />
//                 <Bar dataKey="value" fill="#0d6efd" radius={[8, 8, 0, 0]} />
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//         <div className="col-lg-6 col-12">
//           <div className="card shadow-sm p-4 h-100">
//             <h5 className="mb-3">Role Breakdown</h5>
//             <ResponsiveContainer width="100%" height={300}>
//               <PieChart>
//                 <Pie
//                   data={chartData}
//                   cx="50%"
//                   cy="50%"
//                   outerRadius={100}
//                   dataKey="value"
//                   label
//                 >
//                   {chartData.map((entry, index) => (
//                     <Cell key={index} fill={COLORS[index]} />
//                   ))}
//                 </Pie>
//                 <Tooltip />
//                 <Legend />
//               </PieChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//       </div>


//     </div>
//   );
// }

// /* ================= STAT CARD ================= */
// function DashboardCard({ title, value, color }) {
//   return (
//     <div className="col-xl col-lg-4 col-md-6 col-sm-6 col-12">
//       <div className={`card bg-${color} text-white shadow-sm h-100 border-0`}>
//         <div className="card-body text-center">
//           <h4 className="fw-bold">{value}</h4>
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
  const [loading, setLoading] = useState(true);
  const [activeChart, setActiveChart] = useState('bar');
  const [timeRange, setTimeRange] = useState('week');

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await API.get("/super-admin/dashboard-stats");
      setStats(res.data.data);
    } catch (err) {
      console.error("Dashboard error:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }} role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3 text-muted">Loading dashboard...</p>
      </div>
    );
  }

  if (!stats) return null;

  const chartData = [
    { name: "Doctors", value: stats.totalDoctors, icon: "👨‍⚕️" },
    { name: "Patients", value: stats.totalPatients, icon: "👤" },
    {
      name: "Admins",
      value: stats.totalUsers - stats.totalDoctors - stats.totalPatients,
      icon: "👑"
    }
  ];

  const COLORS = ["#0d6efd", "#198754", "#ffc107"];

  // Format currency
  const formatRevenue = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  return (
    <div className="container-fluid px-4 py-4">

      {/* Header with Gradient */}
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <h2 className="fw-bold mb-1" style={{ 
            background: 'linear-gradient(135deg, #0d6efd, #0dcaf0)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontSize: '2rem'
          }}>
            Super Admin Dashboard
          </h2>
          <p className="text-muted mb-0">
            <i className="bi bi-grid me-2"></i>
            Overview & Analytics
          </p>
        </div>
        <div className="d-flex gap-2">
          <button 
            className="btn btn-light border shadow-sm" 
            onClick={fetchStats}
            style={{ borderRadius: '12px', padding: '10px 20px' }}
          >
            <i className="bi bi-arrow-repeat me-2"></i>
            Refresh Data
          </button>
          <button 
            className="btn btn-primary shadow-sm" 
            style={{ borderRadius: '12px', padding: '10px 20px' }}
          >
            <i className="bi bi-download me-2"></i>
            Export Report
          </button>
        </div>
      </div>

      {/* Enhanced Stat Cards */}
      <div className="row g-4 mb-4">
        {/* Total Users Card */}
        <div className="col-xl-2 col-lg-4 col-md-6">
          <div className="card h-100 border-0 shadow-sm" style={{ borderRadius: '20px', overflow: 'hidden' }}>
            <div className="card-body p-4">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <div className="bg-primary bg-opacity-10 p-3 rounded-3">
                  <i className="bi bi-people-fill text-primary" style={{ fontSize: '1.5rem' }}></i>
                </div>
                <span className="badge bg-success bg-opacity-10 text-success px-3 py-2 rounded-pill">
                  <i className="bi bi-arrow-up me-1"></i>12%
                </span>
              </div>
              <h6 className="text-muted mb-2">Total Users</h6>
              <h3 className="fw-bold mb-0">{stats.totalUsers}</h3>
              <small className="text-muted">Active this month</small>
            </div>
          </div>
        </div>

        {/* Doctors Card */}
        <div className="col-xl-2 col-lg-4 col-md-6">
          <div className="card h-100 border-0 shadow-sm" style={{ borderRadius: '20px' }}>
            <div className="card-body p-4">
              <div className="bg-info bg-opacity-10 p-3 rounded-3 mb-3 d-inline-block">
                <i className="bi bi-person-badge-fill text-info" style={{ fontSize: '1.5rem' }}></i>
              </div>
              <h6 className="text-muted mb-2">Doctors</h6>
              <h3 className="fw-bold mb-0">{stats.totalDoctors}</h3>
              <small className="text-success">
                <i className="bi bi-arrow-up me-1"></i>+3 new
              </small>
            </div>
          </div>
        </div>

        {/* Patients Card */}
        <div className="col-xl-2 col-lg-4 col-md-6">
          <div className="card h-100 border-0 shadow-sm" style={{ borderRadius: '20px' }}>
            <div className="card-body p-4">
              <div className="bg-success bg-opacity-10 p-3 rounded-3 mb-3 d-inline-block">
                <i className="bi bi-heart-pulse-fill text-success" style={{ fontSize: '1.5rem' }}></i>
              </div>
              <h6 className="text-muted mb-2">Patients</h6>
              <h3 className="fw-bold mb-0">{stats.totalPatients}</h3>
              <small className="text-success">
                <i className="bi bi-arrow-up me-1"></i>+8 new
              </small>
            </div>
          </div>
        </div>

        {/* Appointments Card */}
        <div className="col-xl-2 col-lg-4 col-md-6">
          <div className="card h-100 border-0 shadow-sm" style={{ borderRadius: '20px' }}>
            <div className="card-body p-4">
              <div className="bg-warning bg-opacity-10 p-3 rounded-3 mb-3 d-inline-block">
                <i className="bi bi-calendar-check-fill text-warning" style={{ fontSize: '1.5rem' }}></i>
              </div>
              <h6 className="text-muted mb-2">Appointments</h6>
              <h3 className="fw-bold mb-0">{stats.totalAppointments}</h3>
              <small className="text-warning">
                <i className="bi bi-clock me-1"></i>24 today
              </small>
            </div>
          </div>
        </div>

        {/* Revenue Card */}
        <div className="col-xl-2 col-lg-4 col-md-6">
          <div className="card h-100 border-0 shadow-sm" style={{ borderRadius: '20px' }}>
            <div className="card-body p-4">
              <div className="bg-danger bg-opacity-10 p-3 rounded-3 mb-3 d-inline-block">
                <i className="bi bi-currency-rupee text-danger" style={{ fontSize: '1.5rem' }}></i>
              </div>
              <h6 className="text-muted mb-2">Revenue</h6>
              <h3 className="fw-bold mb-0">{formatRevenue(stats.totalRevenue)}</h3>
              <small className="text-danger">
                <i className="bi bi-arrow-up me-1"></i>+15% vs last month
              </small>
            </div>
          </div>
        </div>

        {/* System Health Card */}
        <div className="col-xl-2 col-lg-4 col-md-6">
          <div className="card h-100 border-0 shadow-sm" style={{ borderRadius: '20px' }}>
            <div className="card-body p-4">
              <div className="bg-secondary bg-opacity-10 p-3 rounded-3 mb-3 d-inline-block">
                <i className="bi bi-shield-check text-secondary" style={{ fontSize: '1.5rem' }}></i>
              </div>
              <h6 className="text-muted mb-2">System Health</h6>
              <h3 className="fw-bold mb-0">98%</h3>
              <small className="text-success">All systems operational</small>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions Row */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card border-0 shadow-sm" style={{ borderRadius: '20px' }}>
            <div className="card-body p-3">
              <div className="d-flex gap-2 flex-wrap">
                <button className="btn btn-primary rounded-pill px-4">
                  <i className="bi bi-plus-circle me-2"></i>
                  Add New User
                </button>
                <button className="btn btn-outline-primary rounded-pill px-4">
                  <i className="bi bi-gear me-2"></i>
                  System Settings
                </button>
                <button className="btn btn-outline-secondary rounded-pill px-4">
                  <i className="bi bi-funnel me-2"></i>
                  Filter Data
                </button>
                <button className="btn btn-outline-success rounded-pill px-4">
                  <i className="bi bi-file-text me-2"></i>
                  Generate Report
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="row g-4">
        {/* Chart Controls */}
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-3">
            <div className="btn-group" style={{ borderRadius: '50px', overflow: 'hidden' }}>
              <button 
                className={`btn ${activeChart === 'bar' ? 'btn-primary' : 'btn-light'}`}
                onClick={() => setActiveChart('bar')}
              >
                Bar Chart
              </button>
              <button 
                className={`btn ${activeChart === 'pie' ? 'btn-primary' : 'btn-light'}`}
                onClick={() => setActiveChart('pie')}
              >
                Pie Chart
              </button>
            </div>
            
            <div className="btn-group" style={{ borderRadius: '50px', overflow: 'hidden' }}>
              <button 
                className={`btn btn-sm ${timeRange === 'week' ? 'btn-primary' : 'btn-light'}`}
                onClick={() => setTimeRange('week')}
              >
                Week
              </button>
              <button 
                className={`btn btn-sm ${timeRange === 'month' ? 'btn-primary' : 'btn-light'}`}
                onClick={() => setTimeRange('month')}
              >
                Month
              </button>
              <button 
                className={`btn btn-sm ${timeRange === 'year' ? 'btn-primary' : 'btn-light'}`}
                onClick={() => setTimeRange('year')}
              >
                Year
              </button>
            </div>
          </div>
        </div>

        {/* Main Chart */}
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '25px' }}>
            <div className="card-header bg-transparent border-0 pt-4 px-4">
              <div className="d-flex justify-content-between align-items-center">
                <h5 className="mb-0 fw-bold">
                  <i className="bi bi-graph-up me-2 text-primary"></i>
                  User Distribution
                </h5>
                <div className="d-flex gap-3">
                  <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill">
                    <span className="bg-primary rounded-circle me-2" style={{ width: '8px', height: '8px', display: 'inline-block' }}></span>
                    Doctors: {stats.totalDoctors}
                  </span>
                  <span className="badge bg-success bg-opacity-10 text-success px-3 py-2 rounded-pill">
                    <span className="bg-success rounded-circle me-2" style={{ width: '8px', height: '8px', display: 'inline-block' }}></span>
                    Patients: {stats.totalPatients}
                  </span>
                  <span className="badge bg-warning bg-opacity-10 text-warning px-3 py-2 rounded-pill">
                    <span className="bg-warning rounded-circle me-2" style={{ width: '8px', height: '8px', display: 'inline-block' }}></span>
                    Admins: {chartData[2].value}
                  </span>
                </div>
              </div>
            </div>
            <div className="card-body">
              <ResponsiveContainer width="100%" height={350}>
                {activeChart === 'bar' ? (
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        borderRadius: '12px',
                        border: 'none',
                        boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
                      }}
                    />
                    <Bar 
                      dataKey="value" 
                      fill="url(#gradient)"
                      radius={[8, 8, 0, 0]}
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#0d6efd" stopOpacity={1}/>
                        <stop offset="100%" stopColor="#0d6efd" stopOpacity={0.6}/>
                      </linearGradient>
                    </defs>
                  </BarChart>
                ) : (
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index]} stroke="white" strokeWidth={2} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend 
                      layout="vertical" 
                      align="right"
                      verticalAlign="middle"
                    />
                  </PieChart>
                )}
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '25px' }}>
            <div className="card-header bg-transparent border-0 pt-4 px-4">
              <div className="d-flex justify-content-between align-items-center">
                <h5 className="mb-0 fw-bold">
                  <i className="bi bi-activity me-2 text-primary"></i>
                  Recent Activity
                </h5>
                <span className="badge bg-primary rounded-pill">12 new</span>
              </div>
            </div>
            <div className="card-body">
              <div className="timeline">
                {/* Activity Item 1 */}
                <div className="d-flex gap-3 mb-4">
                  <div className="bg-primary bg-opacity-10 rounded-circle p-2" style={{ width: '40px', height: '40px' }}>
                    <i className="bi bi-person-plus-fill text-primary"></i>
                  </div>
                  <div>
                    <h6 className="mb-1">New Doctor Registered</h6>
                    <p className="text-muted small mb-1">Dr. Sarah Johnson joined as Cardiologist</p>
                    <small className="text-muted">5 min ago</small>
                  </div>
                </div>

                {/* Activity Item 2 */}
                <div className="d-flex gap-3 mb-4">
                  <div className="bg-success bg-opacity-10 rounded-circle p-2" style={{ width: '40px', height: '40px' }}>
                    <i className="bi bi-calendar-check-fill text-success"></i>
                  </div>
                  <div>
                    <h6 className="mb-1">Appointment Completed</h6>
                    <p className="text-muted small mb-1">Patient Mike Ross with Dr. Wilson</p>
                    <small className="text-muted">1 hour ago</small>
                  </div>
                </div>

                {/* Activity Item 3 */}
                <div className="d-flex gap-3 mb-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle p-2" style={{ width: '40px', height: '40px' }}>
                    <i className="bi bi-currency-rupee text-warning"></i>
                  </div>
                  <div>
                    <h6 className="mb-1">Payment Received</h6>
                    <p className="text-muted small mb-1">₹5,000 from Patient #2345</p>
                    <small className="text-muted">2 hours ago</small>
                  </div>
                </div>

                {/* Activity Item 4 */}
                <div className="d-flex gap-3">
                  <div className="bg-info bg-opacity-10 rounded-circle p-2" style={{ width: '40px', height: '40px' }}>
                    <i className="bi bi-shield-check text-info"></i>
                  </div>
                  <div>
                    <h6 className="mb-1">System Backup</h6>
                    <p className="text-muted small mb-1">Daily backup completed successfully</p>
                    <small className="text-muted">3 hours ago</small>
                  </div>
                </div>
              </div>
            </div>
            <div className="card-footer bg-transparent border-0 pb-4 px-4">
              <button className="btn btn-light w-100 rounded-pill">
                View All Activity
                <i className="bi bi-arrow-right ms-2"></i>
              </button>
            </div>
          </div>
        </div>

        {/* Additional Stats Row */}
        <div className="col-12 mt-4">
          <div className="row g-4">
            <div className="col-md-3">
              <div className="card border-0 shadow-sm" style={{ borderRadius: '20px' }}>
                <div className="card-body p-4">
                  <div className="d-flex align-items-center gap-3">
                    <div className="bg-primary bg-opacity-10 p-3 rounded-3">
                      <i className="bi bi-person-check-fill text-primary fs-4"></i>
                    </div>
                    <div>
                      <h6 className="text-muted mb-1">Active Today</h6>
                      <h4 className="fw-bold mb-0">156</h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card border-0 shadow-sm" style={{ borderRadius: '20px' }}>
                <div className="card-body p-4">
                  <div className="d-flex align-items-center gap-3">
                    <div className="bg-success bg-opacity-10 p-3 rounded-3">
                      <i className="bi bi-clock-history text-success fs-4"></i>
                    </div>
                    <div>
                      <h6 className="text-muted mb-1">Avg. Response</h6>
                      <h4 className="fw-bold mb-0">2.4 min</h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card border-0 shadow-sm" style={{ borderRadius: '20px' }}>
                <div className="card-body p-4">
                  <div className="d-flex align-items-center gap-3">
                    <div className="bg-warning bg-opacity-10 p-3 rounded-3">
                      <i className="bi bi-star-fill text-warning fs-4"></i>
                    </div>
                    <div>
                      <h6 className="text-muted mb-1"> Satisfaction</h6>
                      <h4 className="fw-bold mb-0">4.8/5</h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card border-0 shadow-sm" style={{ borderRadius: '20px' }}>
                <div className="card-body p-4">
                  <div className="d-flex align-items-center gap-3">
                    <div className="bg-danger bg-opacity-10 p-3 rounded-3">
                      <i className="bi bi-exclamation-triangle-fill text-danger fs-4"></i>
                    </div>
                    <div>
                      <h6 className="text-muted mb-1">Alerts</h6>
                      <h4 className="fw-bold mb-0">3</h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pagination */}
      <div className="d-flex justify-content-center mt-5">
        <nav aria-label="Page navigation">
          <ul className="pagination pagination-lg">
            <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
              <button className="page-link" onClick={() => setCurrentPage(currentPage - 1)} aria-label="Previous">
                <span aria-hidden="true">«</span>
              </button>
            </li>
            {[1, 2, 3, 4, 5].map(page => (
              <li key={page} className={`page-item ${currentPage === page ? 'active' : ''}`}>
                <button className="page-link" onClick={() => setCurrentPage(page)}>
                  {page}
                </button>
              </li>
            ))}
            <li className={`page-item ${currentPage === 5 ? 'disabled' : ''}`}>
              <button className="page-link" onClick={() => setCurrentPage(currentPage + 1)} aria-label="Next">
                <span aria-hidden="true">»</span>
              </button>
            </li>
          </ul>
        </nav>
      </div>

      {/* Custom CSS */}
      <style jsx>{`
        .card {
          transition: all 0.3s ease;
        }
        .card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.1) !important;
        }
        .page-item.active .page-link {
          background: linear-gradient(135deg, #0d6efd, #0b5ed7);
          border-color: #0d6efd;
        }
        .page-link {
          border-radius: 12px;
          margin: 0 3px;
          border: none;
          color: #0d6efd;
          font-weight: 500;
        }
        .btn-group .btn {
          padding: 8px 20px;
        }
        .btn-primary {
          background: linear-gradient(135deg, #0d6efd, #0b5ed7);
          border: none;
        }
        .badge {
          font-weight: 500;
        }
        @media (max-width: 768px) {
          .container-fluid {
            padding: 16px !important;
          }
        }
      `}</style>

    </div>
  );
}

/* ================= STAT CARD ================= */
function DashboardCard({ title, value, color }) {
  return (
    <div className="col-xl col-lg-4 col-md-6 col-sm-6 col-12">
      <div className={`card bg-${color} text-white shadow-sm h-100 border-0`}>
        <div className="card-body text-center">
          <h4 className="fw-bold">{value}</h4>
          <p className="mb-0">{title}</p>
        </div>
      </div>
    </div>
  );
}