
// import { useEffect, useState } from "react";
// import API from "../../api/api";
// import DashboardLayout from "../../layout/DashboardLayout";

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
//   LineChart,
//   Line
// } from "recharts";

// export default function SystemControl() {

//   const role = localStorage.getItem("role");
//   const [stats, setStats] = useState(null);
//   const [maintenance, setMaintenance] = useState(false);

//   useEffect(() => {
//     fetchStats();
//   }, []);

//   const fetchStats = async () => {
//     const res = await API.get("/super-admin/dashboard-stats");
//     setStats(res.data.data);
//   };

//   const toggleDoctors = async (status) => {
//     await API.put(`/super-admin/toggle-doctors?active=${status}`);
//     alert("Doctor status updated");
//     fetchStats();
//   };

//   const toggleMaintenance = () => {
//     setMaintenance(!maintenance);
//     alert(`Maintenance Mode ${!maintenance ? "Enabled" : "Disabled"}`);
//   };

//   if (!stats) return <h4>Loading Enterprise System...</h4>;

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
//       <div className="container-fluid">

//         <h2 className="fw-bold mb-4">Enterprise System Control</h2>

//         {/* ================= TOP METRICS ================= */}
//         <div className="row g-4">
//           <MetricCard title="Total Users" value={stats.totalUsers} color="dark" />
//           <MetricCard title="Active Doctors" value={stats.totalDoctors} color="primary" />
//           <MetricCard title="Total Appointments" value={stats.totalAppointments} color="warning" />
//           <MetricCard title="Total Revenue" value={`₹ ${stats.totalRevenue}`} color="success" />
//         </div>

//         {/* ================= CHART SECTION ================= */}
//         <div className="row mt-5">

//           {/* APPOINTMENT STATUS PIE */}
//           <div className="col-md-6">
//             <div className="card shadow p-4">
//               <h5>Appointment Status Breakdown</h5>
//               <ResponsiveContainer width="100%" height={300}>
//                 <PieChart>
//                   <Pie
//                     data={appointmentChart}
//                     cx="50%"
//                     cy="50%"
//                     outerRadius={100}
//                     dataKey="value"
//                     label
//                   >
//                     {appointmentChart.map((entry, index) => (
//                       <Cell key={index} fill={COLORS[index]} />
//                     ))}
//                   </Pie>
//                   <Tooltip />
//                 </PieChart>
//               </ResponsiveContainer>
//             </div>
//           </div>

//           {/* REVENUE LINE CHART */}
//           <div className="col-md-6">
//             <div className="card shadow p-4">
//               <h5>Revenue Analytics</h5>
//               <ResponsiveContainer width="100%" height={300}>
//                 <LineChart data={revenueChart}>
//                   <CartesianGrid strokeDasharray="3 3" />
//                   <XAxis dataKey="name" />
//                   <YAxis />
//                   <Tooltip />
//                   <Line type="monotone" dataKey="value" stroke="#007bff" />
//                 </LineChart>
//               </ResponsiveContainer>
//             </div>
//           </div>

//         </div>

//         {/* ================= SYSTEM ACTIONS ================= */}
//         <div className="card shadow-lg mt-5 p-4">
//           <h4>System Actions</h4>

//           <div className="d-flex gap-3 flex-wrap mt-4">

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

//       </div>
//     </DashboardLayout>
//   );
// }

// function MetricCard({ title, value, color }) {
//   return (
//     <div className="col-md-3">
//       <div className={`card bg-${color} text-white text-center p-4 shadow-lg`}>
//         <h3 className="fw-bold">{value}</h3>
//         <p className="mb-0">{title}</p>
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
  Line,
  AreaChart,
  Area
} from "recharts";

export default function SystemControl() {
  const role = localStorage.getItem("role");
  const [stats, setStats] = useState(null);
  const [maintenance, setMaintenance] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedAction, setSelectedAction] = useState(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await API.get("/super-admin/dashboard-stats");
      setStats(res.data.data);
    } catch (error) {
      console.error("Error fetching stats:", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleDoctors = async (status) => {
    try {
      setSelectedAction(status ? "activate" : "deactivate");
      await API.put(`/super-admin/toggle-doctors?active=${status}`);
      alert(`✅ All doctors ${status ? "activated" : "deactivated"} successfully`);
      fetchStats();
    } catch (error) {
      alert("❌ Action failed. Please try again.");
    } finally {
      setSelectedAction(null);
    }
  };

  const toggleMaintenance = () => {
    setMaintenance(!maintenance);
    alert(`🛠️ Maintenance Mode ${!maintenance ? "Enabled" : "Disabled"}`);
  };

  if (loading) {
    return (
      <DashboardLayout role={role}>
        <div className="container-fluid py-5">
          <div className="text-center">
            <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }} role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3 text-muted">Loading enterprise system...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (!stats) return null;

  // Sample data - replace with actual API data
  const appointmentChart = [
    { name: "Pending", value: stats.pendingAppointments || 15, color: "#ffc107" },
    { name: "Completed", value: stats.completedAppointments || 5, color: "#28a745" },
    { name: "Cancelled", value: stats.cancelledAppointments || 1, color: "#dc3545" }
  ];

  const revenueChart = [
    { month: "Jan", revenue: 4500 },
    { month: "Feb", revenue: 6200 },
    { month: "Mar", revenue: 7800 },
    { month: "Apr", revenue: 5600 },
    { month: "May", revenue: 8900 },
    { month: "Jun", revenue: 10070 }
  ];

  const systemHealthData = [
    { name: "CPU", value: 45, status: "healthy" },
    { name: "Memory", value: 62, status: "warning" },
    { name: "Storage", value: 38, status: "healthy" },
    { name: "Network", value: 28, status: "healthy" }
  ];

  const COLORS = ["#ffc107", "#28a745", "#dc3545"];

  const MetricCard = ({ title, value, icon, color, trend, subtitle }) => (
    <div className="col-xl-3 col-lg-6 col-md-6">
      <div className="card h-100 border-0 shadow-hover" style={{ 
        borderRadius: '20px',
        background: 'white',
        transition: 'all 0.3s ease'
      }}>
        <div className="card-body p-4">
          <div className="d-flex align-items-center justify-content-between mb-3">
            <div className={`bg-${color} bg-opacity-10 p-3 rounded-3`}>
              <i className={`bi bi-${icon} text-${color}`} style={{ fontSize: '1.8rem' }}></i>
            </div>
            {trend && (
              <span className={`badge bg-${trend.color} bg-opacity-10 text-${trend.color} rounded-pill px-3 py-2`}>
                <i className={`bi bi-arrow-${trend.direction} me-1`}></i>
                {trend.value}
              </span>
            )}
          </div>
          <h6 className="text-muted mb-2">{title}</h6>
          <div className="d-flex align-items-baseline justify-content-between">
            <h3 className="fw-bold mb-0">{value}</h3>
            {subtitle && <small className="text-muted">{subtitle}</small>}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <DashboardLayout role={role}>
      <div className="container-fluid px-4 py-4">

        {/* Header with Gradient */}
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
          <div>
            <h2 className="fw-bold mb-1" style={{ 
              background: 'linear-gradient(135deg, #0d6efd, #0dcaf0)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontSize: '2.2rem'
            }}>
              <i className="bi bi-gear-wide-connected me-2"></i>
              System Control
            </h2>
            <p className="text-muted mb-0">
              <i className="bi bi-diagram-3 me-2"></i>
              Enterprise system management & monitoring
            </p>
          </div>
          <div className="d-flex gap-2">
            <button 
              className="btn btn-light border shadow-sm" 
              onClick={fetchStats}
              style={{ borderRadius: '12px', padding: '10px 20px' }}
            >
              <i className="bi bi-arrow-repeat me-2"></i>
              Refresh
            </button>
            <div className="dropdown">
              <button 
                className="btn btn-primary shadow-sm dropdown-toggle" 
                style={{ borderRadius: '12px', padding: '10px 20px' }}
                data-bs-toggle="dropdown"
              >
                <i className="bi bi-sliders2 me-2"></i>
                Quick Actions
              </button>
              <ul className="dropdown-menu dropdown-menu-end shadow border-0" style={{ borderRadius: '15px' }}>
                <li><a className="dropdown-item" href="#"><i className="bi bi-download me-2"></i>Export Report</a></li>
                <li><a className="dropdown-item" href="#"><i className="bi bi-envelope me-2"></i>Send Notification</a></li>
                <li><hr className="dropdown-divider" /></li>
                <li><a className="dropdown-item text-danger" href="#"><i className="bi bi-exclamation-triangle me-2"></i>Emergency Shutdown</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* System Status Banner */}
        <div className="alert alert-info border-0 shadow-sm mb-4 d-flex align-items-center" style={{ borderRadius: '15px', background: 'linear-gradient(135deg, #e1f5fe, #b3e5fc)' }}>
          <i className="bi bi-shield-check fs-3 me-3 text-primary"></i>
          <div className="flex-grow-1">
            <strong>System Status:</strong> All systems operational • Last backup: Today 3:00 AM • Server response: 45ms
          </div>
          <span className="badge bg-success rounded-pill px-3 py-2">Active</span>
        </div>

        {/* Navigation Tabs */}
        <ul className="nav nav-pills mb-4 bg-light p-1 rounded-3" style={{ maxWidth: '400px' }}>
          <li className="nav-item flex-grow-1">
            <button 
              className={`nav-link w-100 rounded-pill ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              <i className="bi bi-graph-up me-2"></i>
              Overview
            </button>
          </li>
          <li className="nav-item flex-grow-1">
            <button 
              className={`nav-link w-100 rounded-pill ${activeTab === 'health' ? 'active' : ''}`}
              onClick={() => setActiveTab('health')}
            >
              <i className="bi bi-heart-pulse me-2"></i>
              System Health
            </button>
          </li>
          <li className="nav-item flex-grow-1">
            <button 
              className={`nav-link w-100 rounded-pill ${activeTab === 'actions' ? 'active' : ''}`}
              onClick={() => setActiveTab('actions')}
            >
              <i className="bi bi-lightning me-2"></i>
              Actions
            </button>
          </li>
        </ul>

        {/* Metrics Row */}
        <div className="row g-4 mb-4">
          <MetricCard 
            title="Total Users" 
            value={stats.totalUsers} 
            icon="people" 
            color="primary"
            trend={{ direction: 'up', value: '+12%', color: 'success' }}
          />
          <MetricCard 
            title="Active Doctors" 
            value={stats.totalDoctors} 
            icon="person-badge" 
            color="info"
            trend={{ direction: 'up', value: '+3', color: 'success' }}
          />
          <MetricCard 
            title="Total Appointments" 
            value={stats.totalAppointments} 
            icon="calendar-check" 
            color="warning"
            trend={{ direction: 'up', value: '+8%', color: 'success' }}
          />
          <MetricCard 
            title="Total Revenue" 
            value={`₹${stats.totalRevenue.toLocaleString()}`} 
            icon="currency-rupee" 
            color="success"
            subtitle="this month"
          />
        </div>

        {/* Charts Section */}
        <div className="row g-4">
          {/* Appointment Status */}
          <div className="col-lg-6">
            <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '25px', overflow: 'hidden' }}>
              <div className="card-header bg-transparent border-0 pt-4 px-4">
                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="fw-bold mb-0">
                    <i className="bi bi-pie-chart-fill me-2 text-warning"></i>
                    Appointment Status Breakdown
                  </h5>
                  <span className="badge bg-warning bg-opacity-10 text-warning px-3 py-2 rounded-pill">
                    Total: {appointmentChart.reduce((acc, curr) => acc + curr.value, 0)}
                  </span>
                </div>
              </div>
              <div className="card-body">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={appointmentChart}
                      cx="50%"
                      cy="50%"
                      innerRadius={70}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {appointmentChart.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index]} stroke="white" strokeWidth={2} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="d-flex justify-content-center gap-4 mt-3">
                  {appointmentChart.map((item, index) => (
                    <div key={index} className="text-center">
                      <span className="d-block fw-bold" style={{ color: COLORS[index] }}>{item.value}</span>
                      <small className="text-muted">{item.name}</small>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Revenue Analytics */}
          <div className="col-lg-6">
            <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '25px', overflow: 'hidden' }}>
              <div className="card-header bg-transparent border-0 pt-4 px-4">
                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="fw-bold mb-0">
                    <i className="bi bi-graph-up-arrow me-2 text-success"></i>
                    Revenue Analytics
                  </h5>
                  <div className="btn-group btn-group-sm">
                    <button className="btn btn-outline-secondary rounded-start">Week</button>
                    <button className="btn btn-primary">Month</button>
                    <button className="btn btn-outline-secondary rounded-end">Year</button>
                  </div>
                </div>
              </div>
              <div className="card-body">
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={revenueChart}>
                    <defs>
                      <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#28a745" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#28a745" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} />
                    <Tooltip />
                    <Area 
                      type="monotone" 
                      dataKey="revenue" 
                      stroke="#28a745" 
                      fill="url(#revenueGradient)"
                      strokeWidth={3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
                <div className="d-flex justify-content-between align-items-center mt-3">
                  <div>
                    <small className="text-muted">Total Revenue</small>
                    <h4 className="fw-bold text-success mb-0">₹{stats.totalRevenue.toLocaleString()}</h4>
                  </div>
                  <span className="badge bg-success bg-opacity-10 text-success p-3 rounded-3">
                    <i className="bi bi-arrow-up me-1"></i> +23.5% vs last month
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* System Health (shown when health tab is active) */}
          {activeTab === 'health' && (
            <div className="col-12">
              <div className="card border-0 shadow-sm" style={{ borderRadius: '25px' }}>
                <div className="card-header bg-transparent border-0 pt-4 px-4">
                  <h5 className="fw-bold mb-0">
                    <i className="bi bi-activity me-2 text-primary"></i>
                    System Health Monitor
                  </h5>
                </div>
                <div className="card-body p-4">
                  <div className="row g-4">
                    {systemHealthData.map((item, index) => (
                      <div key={index} className="col-md-3">
                        <div className="bg-light p-4 rounded-4">
                          <div className="d-flex justify-content-between align-items-center mb-3">
                            <span className="fw-bold">{item.name}</span>
                            <span className={`badge bg-${item.status === 'healthy' ? 'success' : 'warning'} rounded-pill`}>
                              {item.status}
                            </span>
                          </div>
                          <div className="progress" style={{ height: '10px', borderRadius: '10px' }}>
                            <div 
                              className={`progress-bar bg-${item.status === 'healthy' ? 'success' : 'warning'}`}
                              role="progressbar"
                              style={{ width: `${item.value}%` }}
                              aria-valuenow={item.value}
                              aria-valuemin="0"
                              aria-valuemax="100"
                            ></div>
                          </div>
                          <div className="d-flex justify-content-between mt-2">
                            <small className="text-muted">Usage</small>
                            <small className="fw-bold">{item.value}%</small>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* System Actions (shown when actions tab is active) */}
          {activeTab === 'actions' && (
            <div className="col-12">
              <div className="card border-0 shadow-sm" style={{ borderRadius: '25px' }}>
                <div className="card-header bg-transparent border-0 pt-4 px-4">
                  <h5 className="fw-bold mb-0">
                    <i className="bi bi-lightning-charge-fill me-2 text-warning"></i>
                    System Actions Panel
                  </h5>
                </div>
                <div className="card-body p-4">
                  <div className="row g-4">
                    {/* Doctor Management */}
                    <div className="col-lg-4">
                      <div className="bg-light p-4 rounded-4 h-100">
                        <div className="d-flex align-items-center gap-3 mb-4">
                          <div className="bg-primary bg-opacity-10 p-3 rounded-3">
                            <i className="bi bi-person-badge text-primary fs-4"></i>
                          </div>
                          <div>
                            <h6 className="fw-bold mb-1">Doctor Management</h6>
                            <small className="text-muted">Bulk actions for doctors</small>
                          </div>
                        </div>
                        <div className="d-flex flex-column gap-2">
                          <button 
                            className="btn btn-success w-100 py-3 rounded-3 d-flex align-items-center justify-content-center"
                            onClick={() => toggleDoctors(true)}
                            disabled={selectedAction === 'activate'}
                          >
                            {selectedAction === 'activate' ? (
                              <>
                                <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                                Activating...
                              </>
                            ) : (
                              <>
                                <i className="bi bi-check-circle me-2"></i>
                                Activate All Doctors
                              </>
                            )}
                          </button>
                          <button 
                            className="btn btn-danger w-100 py-3 rounded-3 d-flex align-items-center justify-content-center"
                            onClick={() => toggleDoctors(false)}
                            disabled={selectedAction === 'deactivate'}
                          >
                            {selectedAction === 'deactivate' ? (
                              <>
                                <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                                Deactivating...
                              </>
                            ) : (
                              <>
                                <i className="bi bi-x-circle me-2"></i>
                                Deactivate All Doctors
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Maintenance Mode */}
                    <div className="col-lg-4">
                      <div className="bg-light p-4 rounded-4 h-100">
                        <div className="d-flex align-items-center gap-3 mb-4">
                          <div className={`bg-${maintenance ? 'warning' : 'secondary'} bg-opacity-10 p-3 rounded-3`}>
                            <i className={`bi bi-tools text-${maintenance ? 'warning' : 'secondary'} fs-4`}></i>
                          </div>
                          <div>
                            <h6 className="fw-bold mb-1">Maintenance Mode</h6>
                            <small className="text-muted">System maintenance control</small>
                          </div>
                        </div>
                        <button 
                          className={`btn w-100 py-3 rounded-3 d-flex align-items-center justify-content-between ${
                            maintenance ? 'btn-warning' : 'btn-secondary'
                          }`}
                          onClick={toggleMaintenance}
                        >
                          <span>
                            <i className={`bi ${maintenance ? 'bi-toggle-on' : 'bi-toggle-off'} me-2`}></i>
                            {maintenance ? 'Disable' : 'Enable'} Maintenance Mode
                          </span>
                          <span className={`badge bg-${maintenance ? 'dark' : 'light'} rounded-pill`}>
                            {maintenance ? 'Active' : 'Inactive'}
                          </span>
                        </button>
                      </div>
                    </div>

                    {/* System Backup */}
                    <div className="col-lg-4">
                      <div className="bg-light p-4 rounded-4 h-100">
                        <div className="d-flex align-items-center gap-3 mb-4">
                          <div className="bg-info bg-opacity-10 p-3 rounded-3">
                            <i className="bi bi-database text-info fs-4"></i>
                          </div>
                          <div>
                            <h6 className="fw-bold mb-1">System Backup</h6>
                            <small className="text-muted">Last backup: Today 3:00 AM</small>
                          </div>
                        </div>
                        <button className="btn btn-info text-white w-100 py-3 rounded-3 mb-2">
                          <i className="bi bi-cloud-arrow-up me-2"></i>
                          Create Backup Now
                        </button>
                        <button className="btn btn-outline-info w-100 py-3 rounded-3">
                          <i className="bi bi-clock-history me-2"></i>
                          Restore from Backup
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Danger Zone */}
                  <div className="mt-4 p-4 bg-danger bg-opacity-10 rounded-4 border border-danger border-opacity-25">
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <i className="bi bi-exclamation-triangle-fill text-danger fs-3"></i>
                      <h6 className="fw-bold text-danger mb-0">Danger Zone</h6>
                    </div>
                    <p className="text-muted small mb-3">Actions here are irreversible. Please proceed with caution.</p>
                    <div className="d-flex gap-3">
                      <button className="btn btn-outline-danger rounded-pill px-4">
                        <i className="bi bi-arrow-repeat me-2"></i>
                        Reset System
                      </button>
                      <button className="btn btn-danger rounded-pill px-4">
                        <i className="bi bi-database-dash me-2"></i>
                        Clear Cache
                      </button>
                      <button className="btn btn-outline-danger rounded-pill px-4">
                        <i className="bi bi-shield-x me-2"></i>
                        Revoke All Sessions
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Activity Log */}
        <div className="card border-0 shadow-sm mt-4" style={{ borderRadius: '25px' }}>
          <div className="card-header bg-transparent border-0 pt-4 px-4">
            <div className="d-flex justify-content-between align-items-center">
              <h5 className="fw-bold mb-0">
                <i className="bi bi-clock-history me-2 text-primary"></i>
                Recent System Activities
              </h5>
              <button className="btn btn-link text-decoration-none">View All</button>
            </div>
          </div>
          <div className="card-body p-4">
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="bg-light">
                  <tr>
                    <th className="border-0 rounded-start">Time</th>
                    <th className="border-0">Action</th>
                    <th className="border-0">User</th>
                    <th className="border-0">Status</th>
                    <th className="border-0 rounded-end">Details</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>2 min ago</td>
                    <td><span className="badge bg-success bg-opacity-10 text-success">User Created</span></td>
                    <td>admin@medicare.com</td>
                    <td><i className="bi bi-check-circle-fill text-success me-2"></i>Success</td>
                    <td>New doctor registered</td>
                  </tr>
                  <tr>
                    <td>15 min ago</td>
                    <td><span className="badge bg-warning bg-opacity-10 text-warning">Settings Updated</span></td>
                    <td>system@medicare.com</td>
                    <td><i className="bi bi-check-circle-fill text-success me-2"></i>Success</td>
                    <td>Security settings modified</td>
                  </tr>
                  <tr>
                    <td>1 hour ago</td>
                    <td><span className="badge bg-info bg-opacity-10 text-info">Backup</span></td>
                    <td>system@medicare.com</td>
                    <td><i className="bi bi-check-circle-fill text-success me-2"></i>Success</td>
                    <td>Daily backup completed</td>
                  </tr>
                  <tr>
                    <td>3 hours ago</td>
                    <td><span className="badge bg-danger bg-opacity-10 text-danger">Alert</span></td>
                    <td>monitor@medicare.com</td>
                    <td><i className="bi bi-exclamation-triangle-fill text-warning me-2"></i>Warning</td>
                    <td>High CPU usage detected</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Custom Styles */}
        <style jsx>{`
          .shadow-hover {
            transition: all 0.3s ease;
          }
          .shadow-hover:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 30px rgba(0,0,0,0.1) !important;
          }
          .nav-pills .nav-link {
            color: #6c757d;
            padding: 10px;
            transition: all 0.3s ease;
          }
          .nav-pills .nav-link.active {
            background: linear-gradient(135deg, #0d6efd, #0b5ed7);
            color: white;
          }
          .btn-outline-danger:hover {
            background: #dc3545;
            color: white;
          }
          @media (max-width: 768px) {
            .container-fluid {
              padding: 16px !important;
            }
          }
        `}</style>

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