

// import { useNavigate, useLocation } from "react-router-dom";
// import { useState, useEffect } from "react";

// export default function DashboardLayout({ children, role }) {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
//   const [hoveredItem, setHoveredItem] = useState(null);

//   const isActive = (path) => location.pathname === path;

//   const logout = () => {
//     if (window.confirm("Are you sure you want to logout?")) {
//       localStorage.clear();
//       navigate("/login");
//     }
//   };

//   // Get user name from localStorage
//   const userName = localStorage.getItem("fullName") || "User";
//   const userEmail = localStorage.getItem("email") || "user@example.com";

//   // Get initials for avatar
//   const getInitials = (name) => {
//     return name
//       .split(' ')
//       .map(word => word[0])
//       .join('')
//       .toUpperCase()
//       .slice(0, 2);
//   };

//   // Menu items with icons and colors based on role
//   const getMenuItems = () => {
//     const items = {
//       SUPER_ADMIN: [
//         { path: "/super-admin-dashboard", icon: "📊", label: "Dashboard", color: "#4f46e5" },
//         { path: "/system-control", icon: "⚙️", label: "System Control", color: "#7c3aed" },
//         { path: "/user-management", icon: "👥", label: "User Management", color: "#2563eb" },
//         { path: "/create-admin", icon: "➕", label: "Create Admin", color: "#16a34a" }
//       ],
//       ADMIN: [
//         { path: "/dashboard", icon: "📊", label: "Dashboard", color: "#4f46e5" },
//         { path: "/patients", icon: "👥", label: "Patients", color: "#2563eb" },
//         { path: "/doctors", icon: "👨‍⚕️", label: "Doctors", color: "#16a34a" },
//         { path: "/appointments", icon: "📅", label: "Appointments", color: "#9333ea" }
//       ],
//       DOCTOR: [
//         { path: "/doctor-dashboard", icon: "📊", label: "Dashboard", color: "#4f46e5" },
//         { path: "/doctor/history", icon: "📋", label: "Patient History", color: "#2563eb" },
//         { path: "/doctor/payments", icon: "💰", label: "Payment Status", color: "#16a34a" },
//         { path: "/doctor/feedback", icon: "⭐", label: "Patient Reviews", color: "#9333ea" }
//       ],
//       PATIENT: [
//         { path: "/patient/dashboard", icon: "📊", label: "Dashboard", color: "#4f46e5" },
//         { path: "/patient/book", icon: "🏥", label: "Book Appointment", color: "#2563eb" },
//         { path: "/patient/records", icon: "📋", label: "My Records", color: "#16a34a" },
//         { path: "/patient/billing", icon: "💳", label: "Billing", color: "#9333ea" },
//         { path: "/patient/feedback", icon: "⭐", label: "Give Feedback", color: "#f59e0b" }
//       ]
//     };
//     return items[role] || [];
//   };

//   const menuItems = getMenuItems();

//   // Get role color and icon
//   const getRoleInfo = () => {
//     switch(role) {
//       case "SUPER_ADMIN":
//         return { bg: "linear-gradient(135deg, #ef4444, #dc2626)", icon: "👑", label: "Super Admin" };
//       case "ADMIN":
//         return { bg: "linear-gradient(135deg, #3b82f6, #2563eb)", icon: "⚡", label: "Admin" };
//       case "DOCTOR":
//         return { bg: "linear-gradient(135deg, #10b981, #059669)", icon: "👨‍⚕️", label: "Doctor" };
//       case "PATIENT":
//         return { bg: "linear-gradient(135deg, #f59e0b, #d97706)", icon: "👤", label: "Patient" };
//       default:
//         return { bg: "linear-gradient(135deg, #6b7280, #4b5563)", icon: "👤", label: "User" };
//     }
//   };

//   const roleInfo = getRoleInfo();

//   return (
//     <div className={`layout-wrapper ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      
//       {/* Sidebar */}
//       <aside className="sidebar">

//         {/* User Profile */}
//         <div className="user-profile" style={{ background: roleInfo.bg }}>
//           <div className="user-avatar">
//             {getInitials(userName)}
//           </div>
//           {!sidebarCollapsed && (
//             <div className="user-info">
//               <div className="user-name">{userName}</div>
//               <div className="user-role">
//                 <span className="role-badge">{roleInfo.icon} {roleInfo.label}</span>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Navigation Menu */}
//         <nav className="sidebar-nav">
//           <ul className="menu-list">
//             {menuItems.map((item, index) => (
//               <li
//                 key={item.path}
//                 className={`menu-item ${isActive(item.path) ? 'active' : ''}`}
//                 onClick={() => navigate(item.path)}
//                 onMouseEnter={() => setHoveredItem(index)}
//                 onMouseLeave={() => setHoveredItem(null)}
//                 style={{
//                   '--item-color': item.color
//                 }}
//               >
//                 <span className="menu-icon">{item.icon}</span>
//                 {!sidebarCollapsed && (
//                   <>
//                     <span className="menu-label">{item.label}</span>
//                     {hoveredItem === index && (
//                       <span className="menu-tooltip">{item.label}</span>
//                     )}
//                   </>
//                 )}
//                 {isActive(item.path) && <span className="active-indicator"></span>}
//               </li>
//             ))}
//           </ul>
//         </nav>

//         {/* Logout Button */}
//         <div className="sidebar-footer">
//           <button className="logout-btn" onClick={logout}>
//             <span className="logout-icon">🚪</span>
//             {!sidebarCollapsed && <span className="logout-label">Logout</span>}
//           </button>
          
//           {/* System Status */}
//           {!sidebarCollapsed && (
//             <div className="system-status">
//               <div className="status-dot"></div>
//               <span>System Online</span>
//             </div>
//           )}
//         </div>
//       </aside>

//       {/* Main Content Area */}
//       <main className="main-content">
//         <div className="content-header">
//           <div className="header-left">
//             <h1 className="page-title">{menuItems.find(item => isActive(item.path))?.label || 'Dashboard'}</h1>
//           </div>
//           <div className="header-right">
//             <div className="notification-badge">
//               <i className="bi bi-bell"></i>
//               <span className="badge">3</span>
//             </div>
//             <div className="header-user">
//               <div className="header-avatar" style={{ background: roleInfo.bg }}>
//                 {getInitials(userName)}
//               </div>
//             </div>
//           </div>
//         </div>
//         <div className="content-body">
//           {children}
//         </div>
//       </main>

//       <style>{`
//         .layout-wrapper {
//           display: flex;
//           min-height: 100vh;
//           background: #f8fafc;
//           font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
//           transition: all 0.3s ease;
//         }

//         /* ================= SIDEBAR STYLES ================= */
//         .sidebar {
//           width: ${sidebarCollapsed ? '90px' : '300px'};
//           background: linear-gradient(180deg, #1a1f2e 0%, #1e2436 100%);
//           color: white;
//           display: flex;
//           flex-direction: column;
//           position: relative;
//           transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
//           box-shadow: 10px 0 30px rgba(0, 0, 0, 0.1);
//           z-index: 100;
//           margin-top:60px;
//         }

//         .sidebar-header {
//           padding: 24px 20px;
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           border-bottom: 1px solid rgba(255, 255, 255, 0.1);
//         }

//         .logo-container {
//           display: flex;
//           align-items: center;
//           gap: 12px;
//         }

//         .logo-icon {
//           font-size: 32px;
//           filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2));
//         }

//         .logo-text {
//           font-size: 1.4rem;
//           font-weight: 700;
//           background: linear-gradient(135deg, #fff, #e2e8f0);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//           letter-spacing: -0.5px;
//         }

//         .text-highlight {
//           background: linear-gradient(135deg, #4ade80, #22c55e);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//         }

//         .collapse-btn {
//           width: 32px;
//           height: 32px;
//           border-radius: 10px;
//           background: rgba(255, 255, 255, 0.1);
//           border: 1px solid rgba(255, 255, 255, 0.1);
//           color: white;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           cursor: pointer;
//           transition: all 0.3s ease;
//         }

//         .collapse-btn:hover {
//           background: rgba(255, 255, 255, 0.2);
//           transform: scale(1.1);
//         }

//         /* User Profile */
//         .user-profile {
//           margin: 20px;
//           padding: 16px;
//           border-radius: 20px;
//           background: linear-gradient(135deg, #4f46e5, #7c3aed);
//           display: flex;
//           align-items: center;
//           gap: 15px;
//           position: relative;
//           overflow: hidden;
//           box-shadow: 0 10px 20px rgba(79, 70, 229, 0.3);
//         }

//         .user-profile::before {
//           content: '';
//           position: absolute;
//           top: -50%;
//           right: -50%;
//           width: 200%;
//           height: 200%;
//           background: linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.1) 50%, transparent 70%);
//           animation: shimmer 3s infinite;
//         }

//         @keyframes shimmer {
//           0% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
//           100% { transform: translateX(100%) translateY(100%) rotate(45deg); }
//         }

//         .user-avatar {
//           width: 48px;
//           height: 48px;
//           border-radius: 16px;
//           background: rgba(255, 255, 255, 0.2);
//           backdrop-filter: blur(10px);
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           font-weight: 600;
//           font-size: 18px;
//           color: white;
//           border: 2px solid rgba(255, 255, 255, 0.3);
//         }

//         .user-info {
//           flex: 1;
//         }

//         .user-name {
//           font-weight: 600;
//           font-size: 14px;
//           margin-bottom: 4px;
//           color: white;
//         }

//         .role-badge {
//           font-size: 11px;
//           padding: 4px 8px;
//           background: rgba(255, 255, 255, 0.2);
//           border-radius: 20px;
//           display: inline-flex;
//           align-items: center;
//           gap: 4px;
//           backdrop-filter: blur(5px);
//         }

//         /* Navigation Menu */
//         .sidebar-nav {
//           flex: 1;
//           padding: 20px;
//           overflow-y: auto;
//         }

//         .menu-list {
//           list-style: none;
//           padding: 0;
//           margin: 0;
//         }

//         .menu-item {
//           padding: 12px 16px;
//           border-radius: 16px;
//           cursor: pointer;
//           transition: all 0.3s ease;
//           margin-bottom: 8px;
//           display: flex;
//           align-items: center;
//           gap: 12px;
//           position: relative;
//           color: rgba(255, 255, 255, 0.7);
//         }

//         .menu-item:hover {
//           background: rgba(255, 255, 255, 0.1);
//           color: white;
//           transform: translateX(5px);
//         }

//         .menu-item.active {
//           background: linear-gradient(90deg, var(--item-color), transparent);
//           color: white;
//           box-shadow: 0 4px 12px rgba(var(--item-color-rgb), 0.3);
//         }

//         .menu-icon {
//           font-size: 20px;
//           min-width: 24px;
//           text-align: center;
//         }

//         .menu-label {
//           font-size: 14px;
//           font-weight: 500;
//           flex: 1;
//         }

//         .active-indicator {
//           width: 4px;
//           height: 20px;
//           background: white;
//           border-radius: 4px;
//           position: absolute;
//           right: 0;
//           top: 50%;
//           transform: translateY(-50%);
//           box-shadow: 0 0 10px white;
//         }

//         .menu-tooltip {
//           position: absolute;
//           left: 100%;
//           top: 50%;
//           transform: translateY(-50%);
//           background: #1e293b;
//           color: white;
//           padding: 6px 12px;
//           border-radius: 8px;
//           font-size: 12px;
//           white-space: nowrap;
//           margin-left: 10px;
//           z-index: 1000;
//           box-shadow: 0 4px 12px rgba(0,0,0,0.2);
//         }

//         .menu-tooltip::before {
//           content: '';
//           position: absolute;
//           left: -6px;
//           top: 50%;
//           transform: translateY(-50%);
//           border-width: 6px;
//           border-style: solid;
//           border-color: transparent #1e293b transparent transparent;
//         }

//         /* Sidebar Footer */
//         .sidebar-footer {
//           padding: 20px;
//           border-top: 1px solid rgba(255, 255, 255, 0.1);
//         }

//         .logout-btn {
//           width: 100%;
//           padding: 12px;
//           border-radius: 16px;
//           background: rgba(239, 68, 68, 0.1);
//           border: 1px solid rgba(239, 68, 68, 0.2);
//           color: #ef4444;
//           display: flex;
//           align-items: center;
//           gap: 12px;
//           cursor: pointer;
//           transition: all 0.3s ease;
//           font-weight: 500;
//         }

//         .logout-btn:hover {
//           background: #ef4444;
//           color: white;
//           transform: translateY(-2px);
//           box-shadow: 0 8px 20px rgba(239, 68, 68, 0.4);
//         }

//         .logout-icon {
//           font-size: 18px;
//         }

//         .system-status {
//           display: flex;
//           align-items: center;
//           gap: 8px;
//           margin-top: 16px;
//           padding: 8px;
//           background: rgba(255, 255, 255, 0.05);
//           border-radius: 12px;
//           font-size: 12px;
//           color: rgba(255, 255, 255, 0.6);
//         }

//         .status-dot {
//           width: 8px;
//           height: 8px;
//           border-radius: 50%;
//           background: #4ade80;
//           animation: pulse 2s infinite;
//         }

//         @keyframes pulse {
//           0% { box-shadow: 0 0 0 0 rgba(74, 222, 128, 0.7); }
//           70% { box-shadow: 0 0 0 10px rgba(74, 222, 128, 0); }
//           100% { box-shadow: 0 0 0 0 rgba(74, 222, 128, 0); }
//         }

//         /* Main Content Area */
//         .main-content {
//           flex: 1;
//           background: #f8fafc;
//           overflow-y: auto;
//         }

//         .content-header {
//           background: white;
//           padding: 20px 30px;
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03);
//           position: sticky;
//           top: 10;
//           z-index: 90;
//         }

//         .page-title {
//           font-size: 24px;
//           font-weight: 700;
//           background: linear-gradient(135deg, #1e293b, #334155);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//           margin: 0;
//         }

//         .header-right {
//           display: flex;
//           align-items: center;
//           gap: 20px;
//         }

//         .notification-badge {
//           position: relative;
//           cursor: pointer;
//           padding: 8px;
//           background: #f8fafc;
//           border-radius: 12px;
//           transition: all 0.3s ease;
//         }

//         .notification-badge:hover {
//           background: #e2e8f0;
//           transform: scale(1.1);
//         }

//         .notification-badge .badge {
//           position: absolute;
//           top: -5px;
//           right: -5px;
//           background: #ef4444;
//           color: white;
//           font-size: 10px;
//           padding: 2px 6px;
//           border-radius: 10px;
//           border: 2px solid white;
//         }

//         .header-avatar {
//           width: 45px;
//           height: 45px;
//           border-radius: 12px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           font-weight: 600;
//           color: white;
//           cursor: pointer;
//           transition: all 0.3s ease;
//         }

//         .header-avatar:hover {
//           transform: scale(1.05);
//         }

//         .content-body {
//           padding: 30px;
//           animation: fadeIn 0.5s ease;
//         }

//         @keyframes fadeIn {
//           from {
//             opacity: 0;
//             transform: translateY(20px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         /* Scrollbar Styling */
//         .sidebar-nav::-webkit-scrollbar {
//           width: 4px;
//         }

//         .sidebar-nav::-webkit-scrollbar-track {
//           background: rgba(255, 255, 255, 0.05);
//         }

//         .sidebar-nav::-webkit-scrollbar-thumb {
//           background: rgba(255, 255, 255, 0.2);
//           border-radius: 4px;
//         }

//         .sidebar-nav::-webkit-scrollbar-thumb:hover {
//           background: rgba(255, 255, 255, 0.3);
//         }

//         /* Responsive Design */
//         @media (max-width: 768px) {
//           .layout-wrapper {
//             flex-direction: column;
//           }

//           .sidebar {
//             width: 100%;
//             position: fixed;
//             bottom: 0;
//             left: 0;
//             right: 0;
//             z-index: 1000;
//             background: linear-gradient(0deg, #1a1f2e, #1e2436);
//             padding: 10px;
//           }

//           .sidebar-header,
//           .user-profile,
//           .sidebar-footer {
//             display: none;
//           }

//           .sidebar-nav {
//             padding: 0;
//           }

//           .menu-list {
//             display: flex;
//             justify-content: space-around;
//             align-items: center;
//           }

//           .menu-item {
//             padding: 8px;
//             margin: 0;
//             flex-direction: column;
//             gap: 4px;
//           }

//           .menu-icon {
//             font-size: 24px;
//           }

//           .menu-label {
//             font-size: 10px;
//           }

//           .content-header {
//             padding: 15px 20px;
//             margin-bottom: 70px;
//           }

//           .content-body {
//             padding: 20px;
//             margin-bottom: 80px;
//           }
//         }
//       `}</style>

//     </div>
//   );
// }


import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import API from "../api/api";

export default function DashboardLayout({ children, role }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
  
  // Profile Modal State
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [profileData, setProfileData] = useState({
    fullName: "",
    email: "",
    phone: "",
    specialization: "",
    experienceYears: "",
    qualification: "",
    address: "",
    gender: "",
    bloodGroup: "",
    emergencyContact: ""
  });
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState({ show: false, type: '', message: '' });

  const isActive = (path) => location.pathname === path;

  const logout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.clear();
      navigate("/login");
    }
  };

  // Get user info from localStorage
  const userName = localStorage.getItem("fullName") || "User";
  const userId = localStorage.getItem("userId");
  const token = localStorage.getItem("token");

  // Get initials for avatar
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // ================= FETCH PROFILE DATA =================
  const fetchProfileData = async () => {
    setLoading(true);
    try {
      let endpoint = "";
      switch(role) {
        case "SUPER_ADMIN":
        case "ADMIN":
          endpoint = `/admin/profile/${userId}`;
          break;
        case "DOCTOR":
          // First get doctor ID from user ID
          const doctorRes = await API.get("/doctors", {
            headers: { Authorization: `Bearer ${token}` }
          });
          const doctor = doctorRes.data.data.find(d => d.userId == userId);
          if (doctor) {
            endpoint = `/doctors/${doctor.doctorId}`;
          }
          break;
        case "PATIENT":
          // First get patient ID from user ID
          const patientRes = await API.get(`/patients/user/${userId}`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          endpoint = `/patients/${patientRes.data.data.patientId}`;
          break;
        default:
          endpoint = `/users/${userId}`;
      }

      if (endpoint) {
        const response = await API.get(endpoint, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        const data = response.data.data || response.data;
        setProfileData({
          fullName: data.fullName || data.name || userName,
          email: data.email || "",
          phone: data.phone || "",
          specialization: data.specialization || "",
          experienceYears: data.experienceYears || "",
          qualification: data.qualification || "",
          address: data.address || "",
          gender: data.gender || "",
          bloodGroup: data.bloodGroup || "",
          emergencyContact: data.emergencyContact || ""
        });
      }
    } catch (error) {
      console.error("Error fetching profile:", error);
      showNotification('danger', 'Failed to load profile data');
    } finally {
      setLoading(false);
    }
  };

  // ================= UPDATE PROFILE =================
  const updateProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      let endpoint = "";
      let updateData = { ...profileData };
      
      switch(role) {
        case "SUPER_ADMIN":
        case "ADMIN":
          endpoint = `/admin/profile/${userId}`;
          break;
        case "DOCTOR":
          const doctorRes = await API.get("/doctors", {
            headers: { Authorization: `Bearer ${token}` }
          });
          const doctor = doctorRes.data.data.find(d => d.userId == userId);
          if (doctor) {
            endpoint = `/doctors/${doctor.doctorId}`;
          }
          break;
        case "PATIENT":
          const patientRes = await API.get(`/patients/user/${userId}`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          endpoint = `/patients/${patientRes.data.data.patientId}`;
          break;
        default:
          endpoint = `/users/${userId}`;
      }

      if (endpoint) {
        await API.put(endpoint, updateData, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        // Update localStorage if name changed
        if (updateData.fullName) {
          localStorage.setItem("fullName", updateData.fullName);
        }
        
        showNotification('success', 'Profile updated successfully!');
        setTimeout(() => {
          setShowProfileModal(false);
          window.location.reload(); // Refresh to show updated name
        }, 1500);
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      showNotification('danger', error.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  // ================= SHOW NOTIFICATION =================
  const showNotification = (type, message) => {
    setNotification({ show: true, type, message });
    setTimeout(() => {
      setNotification({ show: false, type: '', message: '' });
    }, 3000);
  };

  // Menu items with icons and colors based on role
  const getMenuItems = () => {
    const items = {
      SUPER_ADMIN: [
        { path: "/super-admin-dashboard", icon: "📊", label: "Dashboard", color: "#4f46e5" },
        { path: "/system-control", icon: "⚙️", label: "System Control", color: "#7c3aed" },
        { path: "/user-management", icon: "👥", label: "User Management", color: "#2563eb" },
        { path: "/create-admin", icon: "➕", label: "Create Admin", color: "#16a34a" }
      ],
      ADMIN: [
        { path: "/dashboard", icon: "📊", label: "Dashboard", color: "#4f46e5" },
        { path: "/patients", icon: "👥", label: "Patients", color: "#2563eb" },
        { path: "/doctors", icon: "👨‍⚕️", label: "Doctors", color: "#16a34a" },
        { path: "/appointments", icon: "📅", label: "Appointments", color: "#9333ea" }
      ],
      DOCTOR: [
        { path: "/doctor-dashboard", icon: "📊", label: "Dashboard", color: "#4f46e5" },
        { path: "/doctor/history", icon: "📋", label: "Patient History", color: "#2563eb" },
        { path: "/doctor/payments", icon: "💰", label: "Payment Status", color: "#16a34a" },
        { path: "/doctor/feedback", icon: "⭐", label: "Patient Reviews", color: "#9333ea" }
      ],
      PATIENT: [
        { path: "/patient/dashboard", icon: "📊", label: "Dashboard", color: "#4f46e5" },
        { path: "/patient/book", icon: "🏥", label: "Book Appointment", color: "#2563eb" },
        { path: "/patient/records", icon: "📋", label: "My Records", color: "#16a34a" },
        { path: "/patient/billing", icon: "💳", label: "Billing", color: "#9333ea" },
        { path: "/patient/feedback", icon: "⭐", label: "Give Feedback", color: "#f59e0b" }
      ]
    };
    return items[role] || [];
  };

  const menuItems = getMenuItems();

  // Get role color and icon
  const getRoleInfo = () => {
    switch(role) {
      case "SUPER_ADMIN":
        return { bg: "linear-gradient(135deg, #ef4444, #dc2626)", icon: "👑", label: "Super Admin" };
      case "ADMIN":
        return { bg: "linear-gradient(135deg, #3b82f6, #2563eb)", icon: "⚡", label: "Admin" };
      case "DOCTOR":
        return { bg: "linear-gradient(135deg, #10b981, #059669)", icon: "👨‍⚕️", label: "Doctor" };
      case "PATIENT":
        return { bg: "linear-gradient(135deg, #f59e0b, #d97706)", icon: "👤", label: "Patient" };
      default:
        return { bg: "linear-gradient(135deg, #6b7280, #4b5563)", icon: "👤", label: "User" };
    }
  };

  const roleInfo = getRoleInfo();

  const handleProfileClick = () => {
    fetchProfileData();
    setShowProfileModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className={`layout-wrapper ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      
      {/* Notification Toast */}
      {notification.show && (
        <div className={`notification-toast notification-${notification.type}`}>
          <i className={`bi bi-${notification.type === 'success' ? 'check-circle' : 'exclamation-triangle'}`}></i>
          <span>{notification.message}</span>
        </div>
      )}

      {/* Sidebar */}
      <aside className="sidebar">
        {/* Logo Area */}
        {/* <div className="sidebar-header">
          <div className="logo-container">
            <div className="logo-icon">🏥</div>
            {!sidebarCollapsed && <span className="logo-text">MediCare<span className="text-highlight">+</span></span>}
          </div>
          <button 
            className="collapse-btn"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <i className={`bi bi-chevron-${sidebarCollapsed ? 'right' : 'left'}`}></i>
          </button>
        </div> */}

        {/* User Profile - Clickable to open profile modal */}
        <div className="user-profile" style={{ background: roleInfo.bg }} onClick={handleProfileClick}>
          <div className="user-avatar">
            {getInitials(userName)}
          </div>
          {!sidebarCollapsed && (
            <div className="user-info">
              <div className="user-name">{userName}</div>
              <div className="user-role">
                <span className="role-badge">{roleInfo.icon} {roleInfo.label}</span>
              </div>
              <div className="edit-profile-hint">
                <i className="bi bi-pencil"></i> Click to edit profile
              </div>
            </div>
          )}
          {sidebarCollapsed && (
            <div className="edit-icon-tooltip">
              <i className="bi bi-pencil"></i>
            </div>
          )}
        </div>

        {/* Navigation Menu */}
        <nav className="sidebar-nav">
          <ul className="menu-list">
            {menuItems.map((item, index) => (
              <li
                key={item.path}
                className={`menu-item ${isActive(item.path) ? 'active' : ''}`}
                onClick={() => navigate(item.path)}
                onMouseEnter={() => setHoveredItem(index)}
                onMouseLeave={() => setHoveredItem(null)}
                style={{
                  '--item-color': item.color
                }}
              >
                <span className="menu-icon">{item.icon}</span>
                {!sidebarCollapsed && (
                  <>
                    <span className="menu-label">{item.label}</span>
                    {hoveredItem === index && (
                      <span className="menu-tooltip">{item.label}</span>
                    )}
                  </>
                )}
                {isActive(item.path) && <span className="active-indicator"></span>}
              </li>
            ))}
          </ul>
        </nav>

        {/* Logout Button */}
        <div className="sidebar-footer">
          <button className="logout-btn" onClick={logout}>
            <span className="logout-icon">🚪</span>
            {!sidebarCollapsed && <span className="logout-label">Logout</span>}
          </button>
          
          {/* System Status */}
          {!sidebarCollapsed && (
            <div className="system-status">
              <div className="status-dot"></div>
              <span>System Online</span>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        <div className="content-header">
          <div className="header-left">
            <h1 className="page-title">{menuItems.find(item => isActive(item.path))?.label || 'Dashboard'}</h1>
          </div>
          <div className="header-right">
            <div className="notification-badge">
              <i className="bi bi-bell"></i>
              <span className="badge">3</span>
            </div>
            <div className="header-user" onClick={handleProfileClick} style={{ cursor: 'pointer' }}>
              <div className="header-avatar" style={{ background: roleInfo.bg }}>
                {getInitials(userName)}
              </div>
            </div>
          </div>
        </div>
        <div className="content-body">
          {children}
        </div>
      </main>

      {/* Profile Edit Modal */}
      {showProfileModal && (
        <div className="modal-overlay" onClick={() => setShowProfileModal(false)}>
          <div className="profile-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header" style={{ background: roleInfo.bg }}>
              <h3>
                <i className="bi bi-pencil-square"></i>
                Edit Profile
              </h3>
              <button className="close-btn" onClick={() => setShowProfileModal(false)}>
                <i className="bi bi-x-lg"></i>
              </button>
            </div>
            
            <form onSubmit={updateProfile}>
              <div className="modal-body">
                {loading && !profileData.fullName ? (
                  <div className="loading-spinner">
                    <div className="spinner"></div>
                    <p>Loading profile data...</p>
                  </div>
                ) : (
                  <>
                    {/* Basic Info Section */}
                    <div className="form-section">
                      <h4>Basic Information</h4>
                      <div className="form-row">
                        <div className="form-group">
                          <label>
                            <i className="bi bi-person"></i>
                            Full Name
                          </label>
                          <input
                            type="text"
                            name="fullName"
                            value={profileData.fullName}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                        
                        <div className="form-group">
                          <label>
                            <i className="bi bi-envelope"></i>
                            Email
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={profileData.email}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                      </div>

                      <div className="form-row">
                        <div className="form-group">
                          <label>
                            <i className="bi bi-telephone"></i>
                            Phone
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={profileData.phone}
                            onChange={handleInputChange}
                          />
                        </div>

                        <div className="form-group">
                          <label>
                            <i className="bi bi-gender-ambiguous"></i>
                            Gender
                          </label>
                          <select
                            name="gender"
                            value={profileData.gender}
                            onChange={handleInputChange}
                          >
                            <option value="">Select Gender</option>
                            <option value="MALE">Male</option>
                            <option value="FEMALE">Female</option>
                            <option value="OTHER">Other</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Contact & Address Section */}
                    <div className="form-section">
                      <h4>Contact & Address</h4>
                      <div className="form-group">
                        <label>
                          <i className="bi bi-geo-alt"></i>
                          Address
                        </label>
                        <input
                          type="text"
                          name="address"
                          value={profileData.address}
                          onChange={handleInputChange}
                          placeholder="Enter your address"
                        />
                      </div>

                      <div className="form-row">
                        <div className="form-group">
                          <label>
                            <i className="bi bi-droplet"></i>
                            Blood Group
                          </label>
                          <select
                            name="bloodGroup"
                            value={profileData.bloodGroup}
                            onChange={handleInputChange}
                          >
                            <option value="">Select Blood Group</option>
                            <option value="A+">A+</option>
                            <option value="A-">A-</option>
                            <option value="B+">B+</option>
                            <option value="B-">B-</option>
                            <option value="AB+">AB+</option>
                            <option value="AB-">AB-</option>
                            <option value="O+">O+</option>
                            <option value="O-">O-</option>
                          </select>
                        </div>

                        <div className="form-group">
                          <label>
                            <i className="bi bi-telephone-forward"></i>
                            Emergency Contact
                          </label>
                          <input
                            type="tel"
                            name="emergencyContact"
                            value={profileData.emergencyContact}
                            onChange={(e) => {
                              const value = e.target.value.replace(/[^0-9]/g, '');
                              handleInputChange({ target: { name: 'emergencyContact', value } });
                            }}
                            maxLength="10"
                            placeholder="Emergency contact number"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Doctor-specific fields */}
                    {(role === "DOCTOR") && (
                      <div className="form-section">
                        <h4>Professional Information</h4>
                        <div className="form-row">
                          <div className="form-group">
                            <label>
                              <i className="bi bi-stethoscope"></i>
                              Specialization
                            </label>
                            <input
                              type="text"
                              name="specialization"
                              value={profileData.specialization}
                              onChange={handleInputChange}
                              placeholder="e.g., Cardiologist"
                            />
                          </div>

                          <div className="form-group">
                            <label>
                              <i className="bi bi-clock-history"></i>
                              Experience (Years)
                            </label>
                            <input
                              type="number"
                              name="experienceYears"
                              value={profileData.experienceYears}
                              onChange={handleInputChange}
                              min="0"
                              placeholder="Years of experience"
                            />
                          </div>
                        </div>

                        <div className="form-group">
                          <label>
                            <i className="bi bi-award"></i>
                            Qualification
                          </label>
                          <input
                            type="text"
                            name="qualification"
                            value={profileData.qualification}
                            onChange={handleInputChange}
                            placeholder="e.g., MBBS, MD"
                          />
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>

              <div className="modal-footer">
                <button 
                  type="button" 
                  className="cancel-btn"
                  onClick={() => setShowProfileModal(false)}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="save-btn"
                  disabled={loading}
                  style={{ background: roleInfo.bg }}
                >
                  {loading ? (
                    <>
                      <span className="spinner-small"></span>
                      Saving...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-check-circle"></i>
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .layout-wrapper {
          display: flex;
          min-height: 100vh;
          background: #f8fafc;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          transition: all 0.3s ease;
        }

        /* ================= SIDEBAR STYLES ================= */
        .sidebar {
          width: ${sidebarCollapsed ? '90px' : '300px'};
          background: linear-gradient(180deg, #1a1f2e 0%, #1e2436 100%);
          color: white;
          display: flex;
          flex-direction: column;
          position: relative;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 10px 0 30px rgba(0, 0, 0, 0.1);
          z-index: 100;
          margin-top: 60px;
        }

        .sidebar-header {
          padding: 24px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .logo-container {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .logo-icon {
          font-size: 32px;
          filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2));
        }

        .logo-text {
          font-size: 1.4rem;
          font-weight: 700;
          background: linear-gradient(135deg, #fff, #e2e8f0);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          letter-spacing: -0.5px;
        }

        .text-highlight {
          background: linear-gradient(135deg, #4ade80, #22c55e);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .collapse-btn {
          width: 32px;
          height: 32px;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .collapse-btn:hover {
          background: rgba(255, 255, 255, 0.2);
          transform: scale(1.1);
        }

        /* User Profile */
        .user-profile {
          margin: 20px;
          padding: 16px;
          border-radius: 20px;
          background: linear-gradient(135deg, #4f46e5, #7c3aed);
          display: flex;
          align-items: center;
          gap: 15px;
          position: relative;
          overflow: hidden;
          box-shadow: 0 10px 20px rgba(79, 70, 229, 0.3);
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .user-profile:hover {
          transform: translateY(-2px);
          box-shadow: 0 15px 30px rgba(79, 70, 229, 0.4);
        }

        .user-profile::before {
          content: '';
          position: absolute;
          top: -50%;
          right: -50%;
          width: 200%;
          height: 200%;
          background: linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.1) 50%, transparent 70%);
          animation: shimmer 3s infinite;
        }

        @keyframes shimmer {
          0% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
          100% { transform: translateX(100%) translateY(100%) rotate(45deg); }
        }

        .user-avatar {
          width: 48px;
          height: 48px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: 18px;
          color: white;
          border: 2px solid rgba(255, 255, 255, 0.3);
          transition: all 0.3s ease;
        }

        .user-profile:hover .user-avatar {
          transform: scale(1.05);
          border-color: white;
        }

        .user-info {
          flex: 1;
        }

        .user-name {
          font-weight: 600;
          font-size: 14px;
          margin-bottom: 4px;
          color: white;
        }

        .role-badge {
          font-size: 11px;
          padding: 4px 8px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 20px;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          backdrop-filter: blur(5px);
        }

        .edit-profile-hint {
          font-size: 10px;
          color: rgba(255, 255, 255, 0.7);
          margin-top: 4px;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .edit-icon-tooltip {
          position: absolute;
          top: 5px;
          right: 5px;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .user-profile:hover .edit-icon-tooltip {
          opacity: 1;
        }

        /* Navigation Menu */
        .sidebar-nav {
          flex: 1;
          padding: 20px;
          overflow-y: auto;
        }

        .menu-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .menu-item {
          padding: 12px 16px;
          border-radius: 16px;
          cursor: pointer;
          transition: all 0.3s ease;
          margin-bottom: 8px;
          display: flex;
          align-items: center;
          gap: 12px;
          position: relative;
          color: rgba(255, 255, 255, 0.7);
        }

        .menu-item:hover {
          background: rgba(255, 255, 255, 0.1);
          color: white;
          transform: translateX(5px);
        }

        .menu-item.active {
          background: linear-gradient(90deg, var(--item-color), transparent);
          color: white;
        }

        .menu-icon {
          font-size: 20px;
          min-width: 24px;
          text-align: center;
        }

        .menu-label {
          font-size: 14px;
          font-weight: 500;
          flex: 1;
        }

        .active-indicator {
          width: 4px;
          height: 20px;
          background: white;
          border-radius: 4px;
          position: absolute;
          right: 0;
          top: 50%;
          transform: translateY(-50%);
          box-shadow: 0 0 10px white;
        }

        .menu-tooltip {
          position: absolute;
          left: 100%;
          top: 50%;
          transform: translateY(-50%);
          background: #1e293b;
          color: white;
          padding: 6px 12px;
          border-radius: 8px;
          font-size: 12px;
          white-space: nowrap;
          margin-left: 10px;
          z-index: 1000;
          box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        }

        .menu-tooltip::before {
          content: '';
          position: absolute;
          left: -6px;
          top: 50%;
          transform: translateY(-50%);
          border-width: 6px;
          border-style: solid;
          border-color: transparent #1e293b transparent transparent;
        }

        /* Sidebar Footer */
        .sidebar-footer {
          padding: 20px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .logout-btn {
          width: 100%;
          padding: 12px;
          border-radius: 16px;
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.2);
          color: #ef4444;
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-weight: 500;
        }

        .logout-btn:hover {
          background: #ef4444;
          color: white;
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(239, 68, 68, 0.4);
        }

        .logout-icon {
          font-size: 18px;
        }

        .system-status {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 16px;
          padding: 8px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 12px;
          font-size: 12px;
          color: rgba(255, 255, 255, 0.6);
        }

        .status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #4ade80;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(74, 222, 128, 0.7); }
          70% { box-shadow: 0 0 0 10px rgba(74, 222, 128, 0); }
          100% { box-shadow: 0 0 0 0 rgba(74, 222, 128, 0); }
        }

        /* Main Content Area */
        .main-content {
          flex: 1;
          background: #f8fafc;
          overflow-y: auto;
        }

        .content-header {
          background: white;
          padding: 20px 30px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03);
          position: sticky;
          top: 0;
          z-index: 90;
        }

        .page-title {
          font-size: 24px;
          font-weight: 700;
          background: linear-gradient(135deg, #1e293b, #334155);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin: 0;
        }

        .header-right {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .notification-badge {
          position: relative;
          cursor: pointer;
          padding: 8px;
          background: #f8fafc;
          border-radius: 12px;
          transition: all 0.3s ease;
        }

        .notification-badge:hover {
          background: #e2e8f0;
          transform: scale(1.1);
        }

        .notification-badge .badge {
          position: absolute;
          top: -5px;
          right: -5px;
          background: #ef4444;
          color: white;
          font-size: 10px;
          padding: 2px 6px;
          border-radius: 10px;
          border: 2px solid white;
        }

        .header-avatar {
          width: 45px;
          height: 45px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          color: white;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .header-avatar:hover {
          transform: scale(1.05);
        }

        .content-body {
          padding: 30px;
          animation: fadeIn 0.5s ease;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Notification Toast */
        .notification-toast {
          position: fixed;
          top: 20px;
          right: 20px;
          padding: 15px 25px;
          border-radius: 12px;
          color: white;
          display: flex;
          align-items: center;
          gap: 10px;
          z-index: 10000;
          animation: slideIn 0.3s ease;
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }

        .notification-success {
          background: linear-gradient(135deg, #22c55e, #16a34a);
        }

        .notification-danger {
          background: linear-gradient(135deg, #ef4444, #dc2626);
        }

        @keyframes slideIn {
          from {
            transform: translateX(100px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        /* Profile Modal */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(5px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          animation: fadeIn 0.3s ease;
        }

        .profile-modal {
          background: white;
          border-radius: 30px;
          width: 90%;
          max-width: 600px;
          max-height: 90vh;
          overflow-y: auto;
          animation: slideUp 0.3s ease;
          box-shadow: 0 30px 60px rgba(0,0,0,0.3);
        }

        .profile-modal::-webkit-scrollbar {
          width: 8px;
        }

        .profile-modal::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }

        .profile-modal::-webkit-scrollbar-thumb {
          background: #c1c1c1;
          border-radius: 10px;
        }

        .profile-modal::-webkit-scrollbar-thumb:hover {
          background: #a8a8a8;
        }

        .modal-header {
          padding: 25px 30px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: white;
          border-radius: 30px 30px 0 0;
        }

        .modal-header h3 {
          margin: 0;
          font-size: 1.5rem;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .close-btn {
          background: rgba(255, 255, 255, 0.2);
          border: none;
          width: 35px;
          height: 35px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .close-btn:hover {
          background: rgba(255, 255, 255, 0.3);
          transform: rotate(90deg);
        }

        .modal-body {
          padding: 30px;
        }

        .form-section {
          margin-bottom: 30px;
          padding-bottom: 20px;
          border-bottom: 1px solid #e2e8f0;
        }

        .form-section h4 {
          color: #1e293b;
          font-size: 1.1rem;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
        }

        .form-group {
          margin-bottom: 15px;
        }

        .form-group label {
          display: block;
          margin-bottom: 8px;
          color: #4b5563;
          font-weight: 500;
          font-size: 0.9rem;
        }

        .form-group label i {
          margin-right: 6px;
          color: #4f46e5;
        }

        .form-group input,
        .form-group select {
          width: 100%;
          padding: 12px 15px;
          border: 2px solid #e2e8f0;
          border-radius: 15px;
          font-size: 0.95rem;
          transition: all 0.3s ease;
          background: #f8fafc;
        }

        .form-group input:focus,
        .form-group select:focus {
          outline: none;
          border-color: #4f46e5;
          box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.1);
          background: white;
        }

        .modal-footer {
          padding: 20px 30px;
          border-top: 1px solid #e2e8f0;
          display: flex;
          justify-content: flex-end;
          gap: 15px;
        }

        .cancel-btn {
          padding: 12px 25px;
          border: 2px solid #e2e8f0;
          border-radius: 15px;
          background: white;
          color: #64748b;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .cancel-btn:hover {
          background: #f1f5f9;
          border-color: #cbd5e1;
        }

        .save-btn {
          padding: 12px 30px;
          border: none;
          border-radius: 15px;
          color: white;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .save-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(79, 70, 229, 0.3);
        }

        .save-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .loading-spinner {
          text-align: center;
          padding: 40px;
        }

        .spinner {
          width: 40px;
          height: 40px;
          border: 4px solid #f3f3f3;
          border-top-color: #4f46e5;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin: 0 auto 15px;
        }

        .spinner-small {
          width: 18px;
          height: 18px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        /* Scrollbar Styling */
        .sidebar-nav::-webkit-scrollbar {
          width: 4px;
        }

        .sidebar-nav::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
        }

        .sidebar-nav::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 4px;
        }

        .sidebar-nav::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.3);
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .layout-wrapper {
            flex-direction: column;
          }

          .sidebar {
            width: 100%;
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            z-index: 1000;
            background: linear-gradient(0deg, #1a1f2e, #1e2436);
            padding: 10px;
            margin-top: 0;
          }

          .sidebar-header,
          .sidebar-footer {
            display: none;
          }

          .user-profile {
            display: none;
          }

          .sidebar-nav {
            padding: 0;
          }

          .menu-list {
            display: flex;
            justify-content: space-around;
            align-items: center;
          }

          .menu-item {
            padding: 8px;
            margin: 0;
            flex-direction: column;
            gap: 4px;
          }

          .menu-icon {
            font-size: 24px;
          }

          .menu-label {
            font-size: 10px;
          }

          .content-header {
            padding: 15px 20px;
            margin-bottom: 70px;
          }

          .content-body {
            padding: 20px;
            margin-bottom: 80px;
          }

          .profile-modal {
            width: 95%;
            margin: 10px;
          }

          .form-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

    </div>
  );
}