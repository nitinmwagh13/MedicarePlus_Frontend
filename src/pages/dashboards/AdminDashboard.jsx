
// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import API from "../../api/api";

// export default function AdminDashboard() {

//   const [stats, setStats] = useState(null);
//   const [appointments, setAppointments] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const navigate = useNavigate();

//   // Pagination
//   const [currentPage, setCurrentPage] = useState(1);
//   const pageSize = 5;

//   useEffect(() => {
//     fetchDashboard();
//   }, []);

//   const fetchDashboard = async () => {
//     try {
//       setLoading(true);

//       const statsRes = await API.get("/admin/dashboard");
//       const appointmentRes = await API.get("/appointments");

//       setStats(statsRes.data.data);
//       setAppointments(appointmentRes.data.data);

//     } catch (error) {
//       console.error("Dashboard Error:", error);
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

//   // Pagination Logic
//   const totalPages = Math.ceil(appointments.length / pageSize);
//   const paginatedAppointments = appointments.slice(
//     (currentPage - 1) * pageSize,
//     currentPage * pageSize
//   );

//   const statusBadge = (status) => {
//     switch (status) {
//       case "PENDING":
//         return "badge bg-warning text-dark";
//       case "COMPLETED":
//         return "badge bg-success";
//       case "CANCELLED":
//         return "badge bg-danger";
//       case "APPROVED":
//         return "badge bg-primary";
//       default:
//         return "badge bg-secondary";
//     }
//   };

//   return (
//     <div className="container-fluid px-4">

//       {/* HEADER */}
//       <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
//         <h2 className="fw-bold">Admin Dashboard</h2>
//         <button className="btn btn-outline-primary btn-sm" onClick={fetchDashboard}>
//           🔄 Refresh
//         </button>
//       </div>

//       {/* ================= STAT CARDS ================= */}
//       <div className="row g-4">

//         <DashboardCard title="Doctors" value={stats.totalDoctors} color="primary" />
//         <DashboardCard title="Patients" value={stats.totalPatients} color="success" />
//         <DashboardCard title="Appointments" value={stats.totalAppointments} color="warning" />

//       </div>

//       {/* ================= STATUS CARDS ================= */}
//       <div className="row g-4 mt-3">

//         <DashboardCard title="Pending" value={stats.pendingAppointments} color="info" />
//         <DashboardCard title="Completed" value={stats.completedAppointments} color="success" />
//         <DashboardCard title="Cancelled" value={stats.cancelledAppointments} color="danger" />

//       </div>

//       {/* ================= QUICK ACTIONS ================= */}
//       <div className="card shadow-sm mt-5 p-4 border-0">
//         <h5 className="fw-bold mb-3">Quick Actions</h5>

//         <div className="d-flex gap-3 flex-wrap">
//           <button className="btn btn-primary" onClick={() => navigate("/doctors")}>
//             Manage Doctors
//           </button>
//           <button className="btn btn-success" onClick={() => navigate("/patients")}>
//             Manage Patients
//           </button>
//           <button className="btn btn-warning" onClick={() => navigate("/appointments")}>
//             View Appointments
//           </button>
//         </div>
//       </div>

//       {/* ================= RECENT APPOINTMENTS ================= */}
//       <div className="card shadow-sm mt-5 p-4 border-0">
//         <h5 className="fw-bold mb-3">Recent Appointments</h5>

//         <div className="table-responsive">
//           <table className="table table-hover align-middle">

//             <thead className="table-dark">
//               <tr>
//                 <th>ID</th>
//                 <th>Patient</th>
//                 <th>Doctor</th>
//                 <th>Status</th>
//               </tr>
//             </thead>

//             <tbody>
//               {paginatedAppointments.length === 0 ? (
//                 <tr>
//                   <td colSpan="4" className="text-center text-muted py-4">
//                     No appointments found
//                   </td>
//                 </tr>
//               ) : (
//                 paginatedAppointments.map((a) => (
//                   <tr key={a.appointmentId}>
//                     <td>{a.appointmentId}</td>
//                     <td>{a.patientName || a.patientId}</td>
//                     <td>{a.doctorName || a.doctorId}</td>
//                     <td>
//                       <span className={statusBadge(a.status)}>
//                         {a.status}
//                       </span>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>

//           </table>
//         </div>

//         {/* PAGINATION */}
//         {totalPages > 1 && (
//           <div className="d-flex justify-content-center mt-4">
//             <nav>
//               <ul className="pagination pagination-sm">

//                 <li className={`page-item ${currentPage === 1 && "disabled"}`}>
//                   <button
//                     className="page-link"
//                     onClick={() => setCurrentPage(currentPage - 1)}
//                   >
//                     Prev
//                   </button>
//                 </li>

//                 {[...Array(totalPages)].map((_, index) => (
//                   <li
//                     key={index}
//                     className={`page-item ${currentPage === index + 1 && "active"}`}
//                   >
//                     <button
//                       className="page-link"
//                       onClick={() => setCurrentPage(index + 1)}
//                     >
//                       {index + 1}
//                     </button>
//                   </li>
//                 ))}

//                 <li className={`page-item ${currentPage === totalPages && "disabled"}`}>
//                   <button
//                     className="page-link"
//                     onClick={() => setCurrentPage(currentPage + 1)}
//                   >
//                     Next
//                   </button>
//                 </li>

//               </ul>
//             </nav>
//           </div>
//         )}

//       </div>

//     </div>
//   );
// }

// /* ================= CARD COMPONENT ================= */
// function DashboardCard({ title, value, color }) {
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

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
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
  AreaChart,
  Area,
  LineChart,
  Line
} from "recharts";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [recentActivities, setRecentActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState("week");
  const [selectedChart, setSelectedChart] = useState("bar");

  const navigate = useNavigate();

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      setLoading(true);

      const statsRes = await API.get("/admin/dashboard");
      const appointmentRes = await API.get("/appointments");
      
      // Mock recent activities - replace with actual API
      const activities = [
        { id: 1, action: "New appointment booked", user: "John Doe", time: "5 min ago", type: "booking" },
        { id: 2, action: "Patient registered", user: "Sarah Smith", time: "15 min ago", type: "registration" },
        { id: 3, action: "Appointment completed", user: "Dr. Wilson", time: "1 hour ago", type: "completed" },
        { id: 4, action: "Payment received", user: "Mike Ross", time: "2 hours ago", type: "payment" },
        { id: 5, action: "Prescription uploaded", user: "Dr. Brown", time: "3 hours ago", type: "prescription" }
      ];

      setStats(statsRes.data.data);
      setAppointments(appointmentRes.data.data);
      setRecentActivities(activities);

    } catch (error) {
      console.error("Dashboard Error:", error);
    } finally {
      setLoading(false);
    }
  };

  // Mock chart data - replace with actual API data
  const appointmentTrends = [
    { day: "Mon", appointments: 12, completed: 8, cancelled: 2 },
    { day: "Tue", appointments: 15, completed: 12, cancelled: 1 },
    { day: "Wed", appointments: 18, completed: 15, cancelled: 2 },
    { day: "Thu", appointments: 14, completed: 11, cancelled: 1 },
    { day: "Fri", appointments: 20, completed: 17, cancelled: 2 },
    { day: "Sat", appointments: 10, completed: 8, cancelled: 1 },
    { day: "Sun", appointments: 5, completed: 4, cancelled: 0 }
  ];

  const departmentData = [
    { name: "Cardiology", value: 25, color: "#0d6efd" },
    { name: "Neurology", value: 18, color: "#198754" },
    { name: "Pediatrics", value: 22, color: "#ffc107" },
    { name: "Orthopedics", value: 15, color: "#dc3545" },
    { name: "General", value: 30, color: "#0dcaf0" }
  ];

  const COLORS = ["#0d6efd", "#198754", "#ffc107", "#dc3545", "#0dcaf0"];

  if (loading) {
    return (
      <div className="container-fluid px-4 py-5">
        <div className="text-center">
          <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }} role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 text-muted">Loading dashboard analytics...</p>
        </div>
      </div>
    );
  }

  if (!stats) return null;

  const statusBadge = (status) => {
    switch (status) {
      case "PENDING":
        return "warning";
      case "COMPLETED":
        return "success";
      case "CANCELLED":
        return "danger";
      case "APPROVED":
        return "primary";
      default:
        return "secondary";
    }
  };

  const getActivityIcon = (type) => {
    switch(type) {
      case "booking": return "bi-calendar-check";
      case "registration": return "bi-person-plus";
      case "completed": return "bi-check-circle";
      case "payment": return "bi-currency-rupee";
      case "prescription": return "bi-file-text";
      default: return "bi-bell";
    }
  };

  const getActivityColor = (type) => {
    switch(type) {
      case "booking": return "primary";
      case "registration": return "success";
      case "completed": return "info";
      case "payment": return "warning";
      case "prescription": return "secondary";
      default: return "primary";
    }
  };

  // Pagination Logic
  const totalPages = Math.ceil(appointments.length / pageSize);
  const paginatedAppointments = appointments.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  return (
    <div className="container-fluid px-4 py-4">

      {/* Header with Greeting */}
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <h2 className="fw-bold mb-1" style={{ 
            background: 'linear-gradient(135deg, #0d6efd, #0dcaf0)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontSize: '2.2rem'
          }}>
            <i className="bi bi-speedometer2 me-2"></i>
            Admin Dashboard
          </h2>
          <p className="text-muted mb-0">
            <i className="bi bi-calendar-check me-2"></i>
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>
        
        <div className="d-flex gap-2">
          <div className="dropdown">
            <button className="btn btn-light border shadow-sm dropdown-toggle" 
                    style={{ borderRadius: '12px', padding: '10px 20px' }}
                    data-bs-toggle="dropdown">
              <i className="bi bi-download me-2"></i>
              Export Report
            </button>
            <ul className="dropdown-menu dropdown-menu-end shadow border-0" style={{ borderRadius: '15px' }}>
              <li><a className="dropdown-item" href="#"><i className="bi bi-file-pdf me-2 text-danger"></i>PDF</a></li>
              <li><a className="dropdown-item" href="#"><i className="bi bi-file-excel me-2 text-success"></i>Excel</a></li>
              <li><a className="dropdown-item" href="#"><i className="bi bi-file-csv me-2 text-primary"></i>CSV</a></li>
            </ul>
          </div>
          
          <button className="btn btn-primary shadow-sm" 
                  style={{ borderRadius: '12px', padding: '10px 20px' }}
                  onClick={fetchDashboard}>
            <i className="bi bi-arrow-repeat me-2"></i>
            Refresh
          </button>
        </div>
      </div>

      {/* Welcome Banner */}
      <div className="alert alert-primary border-0 mb-4 d-flex align-items-center" 
           style={{ borderRadius: '20px', background: 'linear-gradient(135deg, #e1f5fe, #b3e5fc)' }}>
        <i className="bi bi-megaphone fs-3 me-3 text-primary"></i>
        <div className="flex-grow-1">
          <strong>Welcome back, Admin!</strong> Here's what's happening with your healthcare center today.
        </div>
        <span className="badge bg-primary rounded-pill px-3 py-2">
          <i className="bi bi-clock me-1"></i>
          {new Date().toLocaleTimeString()}
        </span>
      </div>

      {/* Main Stats Cards */}
      <div className="row g-4 mb-4">
        <div className="col-xl-4 col-md-4">
          <div className="card border-0 shadow-hover" style={{ borderRadius: '25px', background: 'linear-gradient(135deg, #667eea, #764ba2)' }}>
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <p className="text-white opacity-75 mb-1">Total Doctors</p>
                  <h2 className="text-white fw-bold mb-0">{stats.totalDoctors}</h2>
                  <small className="text-white opacity-75">
                    <i className="bi bi-arrow-up me-1"></i>
                    +2 this month
                  </small>
                </div>
                <div className="bg-white bg-opacity-25 p-3 rounded-3">
                  <i className="bi bi-person-badge text-white fs-1"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-4 col-md-4">
          <div className="card border-0 shadow-hover" style={{ borderRadius: '25px', background: 'linear-gradient(135deg, #11998e, #38ef7d)' }}>
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <p className="text-white opacity-75 mb-1">Total Patients</p>
                  <h2 className="text-white fw-bold mb-0">{stats.totalPatients}</h2>
                  <small className="text-white opacity-75">
                    <i className="bi bi-arrow-up me-1"></i>
                    +15 this month
                  </small>
                </div>
                <div className="bg-white bg-opacity-25 p-3 rounded-3">
                  <i className="bi bi-people text-white fs-1"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-4 col-md-4">
          <div className="card border-0 shadow-hover" style={{ borderRadius: '25px', background: 'linear-gradient(135deg, #f093fb, #f5576c)' }}>
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <p className="text-white opacity-75 mb-1">Total Appointments</p>
                  <h2 className="text-white fw-bold mb-0">{stats.totalAppointments}</h2>
                  <small className="text-white opacity-75">
                    <i className="bi bi-arrow-up me-1"></i>
                    +8 this week
                  </small>
                </div>
                <div className="bg-white bg-opacity-25 p-3 rounded-3">
                  <i className="bi bi-calendar-check text-white fs-1"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Appointment Status Cards */}
      <div className="row g-4 mb-4">
        <div className="col-xl-4 col-md-4">
          <div className="card border-0 shadow-sm" style={{ borderRadius: '20px' }}>
            <div className="card-body p-4">
              <div className="d-flex align-items-center gap-3">
                <div className="bg-warning bg-opacity-10 p-3 rounded-3">
                  <i className="bi bi-clock-history text-warning fs-3"></i>
                </div>
                <div>
                  <span className="text-muted d-block">Pending</span>
                  <h3 className="fw-bold mb-0">{stats.pendingAppointments}</h3>
                  <small className="text-warning">Awaiting approval</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-4 col-md-4">
          <div className="card border-0 shadow-sm" style={{ borderRadius: '20px' }}>
            <div className="card-body p-4">
              <div className="d-flex align-items-center gap-3">
                <div className="bg-success bg-opacity-10 p-3 rounded-3">
                  <i className="bi bi-check-circle text-success fs-3"></i>
                </div>
                <div>
                  <span className="text-muted d-block">Completed</span>
                  <h3 className="fw-bold mb-0">{stats.completedAppointments}</h3>
                  <small className="text-success">Successfully done</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-4 col-md-4">
          <div className="card border-0 shadow-sm" style={{ borderRadius: '20px' }}>
            <div className="card-body p-4">
              <div className="d-flex align-items-center gap-3">
                <div className="bg-danger bg-opacity-10 p-3 rounded-3">
                  <i className="bi bi-x-circle text-danger fs-3"></i>
                </div>
                <div>
                  <span className="text-muted d-block">Cancelled</span>
                  <h3 className="fw-bold mb-0">{stats.cancelledAppointments}</h3>
                  <small className="text-danger">Need attention</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="row g-4 mb-4">
        {/* Appointment Trends */}
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm" style={{ borderRadius: '25px' }}>
            <div className="card-header bg-white border-0 pt-4 px-4">
              <div className="d-flex justify-content-between align-items-center">
                <h5 className="fw-bold mb-0">
                  <i className="bi bi-graph-up-arrow me-2 text-primary"></i>
                  Appointment Trends
                </h5>
                <div className="btn-group btn-group-sm">
                  <button 
                    className={`btn ${timeRange === 'week' ? 'btn-primary' : 'btn-light'}`}
                    onClick={() => setTimeRange('week')}
                  >
                    Week
                  </button>
                  <button 
                    className={`btn ${timeRange === 'month' ? 'btn-primary' : 'btn-light'}`}
                    onClick={() => setTimeRange('month')}
                  >
                    Month
                  </button>
                  <button 
                    className={`btn ${timeRange === 'year' ? 'btn-primary' : 'btn-light'}`}
                    onClick={() => setTimeRange('year')}
                  >
                    Year
                  </button>
                </div>
              </div>
            </div>
            <div className="card-body">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={appointmentTrends}>
                  <defs>
                    <linearGradient id="appointmentGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0d6efd" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#0d6efd" stopOpacity={0.2}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      borderRadius: '12px',
                      border: 'none',
                      boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
                    }}
                  />
                  <Bar dataKey="appointments" fill="url(#appointmentGradient)" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="completed" fill="#198754" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="cancelled" fill="#dc3545" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Department Distribution */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '25px' }}>
            <div className="card-header bg-white border-0 pt-4 px-4">
              <h5 className="fw-bold mb-0">
                <i className="bi bi-pie-chart me-2 text-primary"></i>
                Department Distribution
              </h5>
            </div>
            <div className="card-body">
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={departmentData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {departmentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="white" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-3">
                {departmentData.map((dept, index) => (
                  <div key={index} className="d-flex justify-content-between align-items-center mb-2">
                    <span>
                      <span className="legend-dot" style={{ backgroundColor: COLORS[index] }}></span>
                      {dept.name}
                    </span>
                    <span className="fw-bold">{dept.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '25px' }}>
        <div className="card-body p-4">
          <h5 className="fw-bold mb-3">
            <i className="bi bi-lightning-charge me-2 text-warning"></i>
            Quick Actions
          </h5>
          <div className="d-flex gap-3 flex-wrap">
            <button className="btn btn-primary rounded-pill px-4 py-2" onClick={() => navigate("/doctors")}>
              <i className="bi bi-person-badge me-2"></i>
              Manage Doctors
            </button>
            <button className="btn btn-success rounded-pill px-4 py-2" onClick={() => navigate("/patients")}>
              <i className="bi bi-people me-2"></i>
              Manage Patients
            </button>
            <button className="btn btn-warning rounded-pill px-4 py-2" onClick={() => navigate("/appointments")}>
              <i className="bi bi-calendar-check me-2"></i>
              View Appointments
            </button>
            <button className="btn btn-info rounded-pill px-4 py-2" onClick={() => navigate("/reports")}>
              <i className="bi bi-file-text me-2"></i>
              Generate Reports
            </button>
          </div>
        </div>
      </div>

      {/* Recent Appointments and Activities */}
      <div className="row g-4">
        {/* Recent Appointments Table */}
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm" style={{ borderRadius: '25px' }}>
            <div className="card-header bg-white border-0 pt-4 px-4">
              <div className="d-flex justify-content-between align-items-center">
                <h5 className="fw-bold mb-0">
                  <i className="bi bi-calendar-week me-2 text-primary"></i>
                  Recent Appointments
                </h5>
                <button className="btn btn-link text-decoration-none" onClick={() => navigate("/appointments")}>
                  View All <i className="bi bi-arrow-right"></i>
                </button>
              </div>
            </div>
            <div className="card-body p-4">
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead className="bg-light">
                    <tr>
                      <th className="border-0 rounded-start">ID</th>
                      <th className="border-0">Patient</th>
                      <th className="border-0">Doctor</th>
                      <th className="border-0">Status</th>
                      <th className="border-0 rounded-end">Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedAppointments.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="text-center py-5">
                          <i className="bi bi-calendar-x fs-1 text-muted d-block mb-3"></i>
                          <h6 className="text-muted">No appointments found</h6>
                        </td>
                      </tr>
                    ) : (
                      paginatedAppointments.map((a, index) => (
                        <tr key={a.appointmentId} className="appointment-row">
                          <td className="fw-bold">#{a.appointmentId}</td>
                          <td>
                            <div className="d-flex align-items-center">
                              <div className="bg-primary bg-opacity-10 rounded-circle p-2 me-2">
                                <i className="bi bi-person text-primary"></i>
                              </div>
                              {a.patientName || `Patient #${a.patientId}`}
                            </div>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <div className="bg-info bg-opacity-10 rounded-circle p-2 me-2">
                                <i className="bi bi-person-badge text-info"></i>
                              </div>
                              {a.doctorName || `Dr. #${a.doctorId}`}
                            </div>
                          </td>
                          <td>
                            <span className={`badge bg-${statusBadge(a.status)} bg-opacity-10 text-${statusBadge(a.status)} px-3 py-2 rounded-pill`}>
                              <span className={`bg-${statusBadge(a.status)} rounded-circle me-1`} style={{ width: '8px', height: '8px', display: 'inline-block' }}></span>
                              {a.status}
                            </span>
                          </td>
                          <td>
                            <small className="text-muted">
                              <i className="bi bi-clock me-1"></i>
                              {a.appointmentTime || '10:30 AM'}
                            </small>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="d-flex justify-content-between align-items-center mt-4">
                  <small className="text-muted">
                    Showing page {currentPage} of {totalPages}
                  </small>
                  <nav>
                    <ul className="pagination pagination-sm mb-0">
                      <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                        <button className="page-link" onClick={() => setCurrentPage(currentPage - 1)}>
                          <i className="bi bi-chevron-left"></i>
                        </button>
                      </li>
                      {[...Array(totalPages)].map((_, index) => (
                        <li key={index} className={`page-item ${currentPage === index + 1 ? 'active' : ''}`}>
                          <button className="page-link" onClick={() => setCurrentPage(index + 1)}>
                            {index + 1}
                          </button>
                        </li>
                      ))}
                      <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                        <button className="page-link" onClick={() => setCurrentPage(currentPage + 1)}>
                          <i className="bi bi-chevron-right"></i>
                        </button>
                      </li>
                    </ul>
                  </nav>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '25px' }}>
            <div className="card-header bg-white border-0 pt-4 px-4">
              <h5 className="fw-bold mb-0">
                <i className="bi bi-activity me-2 text-primary"></i>
                Recent Activities
              </h5>
            </div>
            <div className="card-body p-4">
              <div className="timeline">
                {recentActivities.map((activity, index) => (
                  <div key={activity.id} className="timeline-item mb-4">
                    <div className="d-flex gap-3">
                      <div className={`bg-${getActivityColor(activity.type)} bg-opacity-10 rounded-circle p-2`} 
                           style={{ width: '40px', height: '40px' }}>
                        <i className={`bi ${getActivityIcon(activity.type)} text-${getActivityColor(activity.type)}`}></i>
                      </div>
                      <div className="flex-grow-1">
                        <h6 className="mb-1 fw-semibold">{activity.action}</h6>
                        <p className="text-muted small mb-1">{activity.user}</p>
                        <small className="text-muted">
                          <i className="bi bi-clock me-1"></i>
                          {activity.time}
                        </small>
                      </div>
                    </div>
                    {index < recentActivities.length - 1 && (
                      <hr className="my-3 opacity-25" />
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="card-footer bg-white border-0 pb-4 px-4">
              <button className="btn btn-light w-100 rounded-pill">
                View All Activities
                <i className="bi bi-arrow-right ms-2"></i>
              </button>
            </div>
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
          box-shadow: 0 15px 40px rgba(0,0,0,0.15) !important;
        }
        .appointment-row {
          transition: all 0.3s ease;
        }
        .appointment-row:hover {
          background-color: #f8f9fa;
          transform: translateX(5px);
        }
        .legend-dot {
          display: inline-block;
          width: 10px;
          height: 10px;
          border-radius: 5px;
          margin-right: 8px;
        }
        .page-item.active .page-link {
          background: linear-gradient(135deg, #0d6efd, #0b5ed7);
          border-color: #0d6efd;
        }
        .page-link {
          color: #0d6efd;
          border: none;
          margin: 0 2px;
          border-radius: 8px !important;
        }
        .bg-primary.bg-opacity-10 { background-color: rgba(13, 110, 253, 0.1) !important; }
        .bg-success.bg-opacity-10 { background-color: rgba(25, 135, 84, 0.1) !important; }
        .bg-warning.bg-opacity-10 { background-color: rgba(255, 193, 7, 0.1) !important; }
        .bg-danger.bg-opacity-10 { background-color: rgba(220, 53, 69, 0.1) !important; }
        .bg-info.bg-opacity-10 { background-color: rgba(13, 202, 240, 0.1) !important; }
        
        @media (max-width: 768px) {
          .container-fluid {
            padding: 16px !important;
          }
        }
      `}</style>

    </div>
  );
}

/* ================= CARD COMPONENT ================= */
function DashboardCard({ title, value, color }) {
  return (
    <div className="col-xl col-lg-6 col-md-6 col-12">
      <div className={`card bg-${color} text-white shadow-sm border-0`}>
        <div className="card-body text-center py-4">
          <h3 className="fw-bold">{value}</h3>
          <p className="mb-0">{title}</p>
        </div>
      </div>
    </div>
  );
}