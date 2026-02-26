

import { useNavigate, useLocation } from "react-router-dom";

export default function DashboardLayout({ children, role }) {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path ? "active-link" : "";

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="layout-wrapper">

      {/* ================= SIDEBAR ================= */}
      <div className="sidebar-pro">

        {/* <div className="brand-section">
          <h3 className="brand-title">MediCare+</h3>
          <span className="role-badge">{role}</span>
        </div> */}

        <ul className="menu-list">

          {role === "SUPER_ADMIN" && (
            <>
              <li className={isActive("/super-admin-dashboard")} onClick={() => navigate("/super-admin-dashboard")}>📊 Dashboard</li>
              <li className={isActive("/system-control")} onClick={() => navigate("/system-control")}>⚙ System Control</li>
              <li className={isActive("/user-management")} onClick={() => navigate("/user-management")}>👥 User Management</li>
              <li className={isActive("/create-admin")} onClick={() => navigate("/create-admin")}>➕ Create Admin</li>
            </>
          )}

          {role === "ADMIN" && (
            <>
            
              <li className={isActive("/patients")} onClick={() => navigate("/patients")}>👥 Patients</li>
              <li className={isActive("/doctors")} onClick={() => navigate("/doctors")}>👨‍⚕ Doctors</li>
              <li className={isActive("/appointments")} onClick={() => navigate("/appointments")}>📅 Appointments</li>
              <li className={isActive("/appointments")} onClick={() => navigate("/appointments")}>+ Add Medicine  </li>
            </>
          )}

          {/* {role === "DOCTOR" && (
            <>
              <li className={isActive("/doctor-dashboard")} onClick={() => navigate("/doctor-dashboard")}>📊 Dashboard</li>
            </>
          )} */}
          {role === "DOCTOR" && (
  <>
    <li
      className={isActive("/doctor-dashboard")}
      onClick={() => navigate("/doctor-dashboard")}
    >
      📊 Dashboard
    </li>

    <li
      className={isActive("/doctor/history")}
      onClick={() => navigate("/doctor/history")}
    >
      🧾 Patient History
    </li>

    <li
      className={isActive("/doctor/payments")}
      onClick={() => navigate("/doctor/payments")}
    >
      💳 Payment Status
    </li>
  </>
)}

          {role === "PATIENT" && (
            <>
              <li className={isActive("/patient/dashboard")} onClick={() => navigate("/patient/dashboard")}>📊 Dashboard</li>
              <li className={isActive("/patient/book")} onClick={() => navigate("/patient/book")}>🏥 Book Appointment</li>
              <li className={isActive("/patient/records")} onClick={() => navigate("/patient/records")}>📋 My Records</li>
              <li className={isActive("/patient/billing")} onClick={() => navigate("/patient/billing")}>💳 Billing</li>
            </>
          )}

        </ul>

        <button className="logout-btn-pro" onClick={logout}>
          🚪 Logout
        </button>

      </div>

      {/* ================= CONTENT ================= */}
       <div className="content-area-pro">
        <div className="topbar-pro">
          {/* Welcome, {localStorage.getItem("fullName")} */}
        </div>

        <div className="page-content">
          {children}
        </div>
      </div>

      {/* ================= STYLES ================= */}
      <style>{`

        .layout-wrapper {
          display: flex;
          min-height: 100vh;
          background: #f4f6f9;
          font-family: 'Segoe UI', sans-serif;
        }

        /* ===== SIDEBAR ===== */
        .sidebar-pro {
          width: 260px;
          background: linear-gradient(180deg, #0f2027, #203a43, #2c5364);
          color: white;
          padding: 25px 20px;
          display: flex;
          flex-direction: column;
          box-shadow: 4px 0 20px rgba(0,0,0,0.15);
          margin-top:78px;
        }

        .brand-section {
          margin-bottom: 40px;
        }

        .brand-title {
          font-weight: 700;
          letter-spacing: 1px;
        }

        .role-badge {
          font-size: 13px;
          opacity: 0.7;
        }

        .menu-list {
          list-style: none;
          padding: 0;
          margin: 12px;
          flex: 1;
        }

        .menu-list li {
          padding: 12px 15px;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-weight: 500;
          // margin-top:10px;
          // margin-bottom:15px;
        }

        .menu-list li:hover {
          background: rgba(255,255,255,0.1);
          transform: translateX(6px);
        }

        .active-link {
          background: rgba(255,255,255,0.2);
          box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        }

        /* ===== LOGOUT BUTTON ===== */
        .logout-btn-pro {
          background: linear-gradient(45deg, #ff416c, #ff4b2b);
          border: none;
          padding: 12px;
          border-radius: 10px;
          color: white;
          font-weight: 600;
          cursor: pointer;
          transition: 0.3s;
        }

        .logout-btn-pro:hover {
          transform: scale(1.05);
          box-shadow: 0 6px 15px rgba(0,0,0,0.3);
        }

        /* ===== CONTENT ===== */
        .content-area-pro {
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .topbar-pro {
          background: white;
          padding: 28px 30px;
          font-weight: 600;
          box-shadow: 0 2px 10px rgba(0,0,0,0.05);
        }

        .page-content {
          padding: 30px;
        }

      `}</style>

    </div>
  );
}