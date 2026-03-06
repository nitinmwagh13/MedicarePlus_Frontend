
// import { Link, useNavigate } from "react-router-dom";
// import { useEffect, useState } from "react";
// import logo from "../assets/logo.png";

// export default function Navbar() {
//   const navigate = useNavigate();
//   const token = localStorage.getItem("token");
//   const [isOpen, setIsOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   // const logout = () => {
//   //   localStorage.clear();
//   //   navigate("/");
//   // };
//   const logout = () => {
//   const confirmLogout = window.confirm("Are you sure you want to logout?");

//   if (confirmLogout) {
//     localStorage.clear();
//     navigate("/");
//   }
// };
//   useEffect(() => {
//     const handleScroll = () => {
//       if (window.scrollY > 50) {
//         setScrolled(true);
//       } else {
//         setScrolled(false);
//       }
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <>
//       <nav
//         className={`navbar navbar-expand-lg fixed-top custom-navbar ${
//           scrolled ? "navbar-scrolled" : ""
//         }`}
//       >
//         <div className="container">

//           {/* LOGO + BRAND */}
//           <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
//             <img src={logo} alt="MediCare+" height="45" />
//             <span className="brand-text">MediCare+</span>
//           </Link>

//           {/* MOBILE TOGGLE */}
//           <button
//             className="navbar-toggler"
//             type="button"
//             onClick={() => setIsOpen(!isOpen)}
//           >
//             <span className="navbar-toggler-icon"></span>
//           </button>

//           {/* NAV LINKS */}
//           <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}>
//             <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-4">

//               <li className="nav-item">
//                 <Link className="nav-link nav-custom" to="/">
//                   Home
//                 </Link>
//               </li>

//               <li ><button className="nav-item" style={{ background:'linear-gradient(135deg, #f0820d, #20bbc9)',
//           color: 'white',
//           borderRadius:'30px',
//           border: 'none',
//           transition: '0.3s',
//           width:'110px',
//           height:'35px',
//           fontWeight:'500'
//               }}>Contact Us</button></li>
//               {!token && (
//                 <>
//                   <li className="nav-item">
//                     <Link className="nav-link nav-custom" to="/login">
//                       Login
//                     </Link>
//                   </li>

//                   <li className="nav-item">
//                     <Link className="btn btn-register px-4" to="/register">
//                       Register
//                     </Link>
//                   </li>
//                 </>
//               )}

//               {token && (
//                 <>
//                   <li className="nav-item">
//                     <Link className="nav-link nav-custom" to="/dashboard">
//                       Dashboard
//                     </Link>
//                   </li>

//                   <li className="nav-item">
//                     <button onClick={logout} className="btn btn-logout px-4">
//                       Logout
//                     </button>
//                   </li>
//                 </>
//               )}
//             </ul>
//           </div>
//         </div>
//       </nav>

//       {/* CUSTOM STYLES */}
//       <style>{`

//       button:hover
//       {
//         transform: translateY(-2px);
//           box-shadow: 0 8px 20px rgba(0,0,0,0.2);
//       }


//         .custom-navbar {
//           background: rgba(13, 36, 90, 0.95);
//           transition: all 0.4s ease;
//           padding: 12px 0;
//         }

//         .navbar-scrolled {
//           background: rgba(13, 36, 90, 0.95);
//           backdrop-filter: blur(12px);
//           box-shadow: 0 4px 20px rgba(0,0,0,0.15);
//         }

//         .brand-text {
//           font-weight: 700;
//           font-size: 1.3rem;
//           color: white;
//         }

//         .nav-custom {
//           color: white !important;
//           font-weight: 500;
//           position: relative;
//           transition: all 0.3s ease;
//         }

//         .nav-custom::after {
//           content: "";
//           position: absolute;
//           width: 0;
//           height: 2px;
//           background: #181817;
//           left: 0;
//           bottom: 0;
//           transition: width 0.3s ease;
//         }

//         .nav-custom:hover::after {
//           width: 100%;
//         }

//         .nav-custom:hover {
//           color: #1e1d1b !important;
//         }

//         .btn-register {
//           background: linear-gradient(135deg, #0dcaf0, #20c997);
//           color: white;
//           border-radius: 30px;
//           border: none;
//           transition: 0.3s;
//         }

//         .btn-register:hover {
//           transform: translateY(-2px);
//           box-shadow: 0 8px 20px rgba(0,0,0,0.2);
//         }

//         .btn-logout {
//           background: linear-gradient(135deg, #dc3545, #b02a37);
//           color: white;
//           border-radius: 30px;
//           border: none;
//           transition: 0.3s;
//         }

//         .btn-logout:hover {
//           transform: translateY(-2px);
//           box-shadow: 0 8px 20px rgba(0,0,0,0.2);
//         }

//         .navbar-toggler {
//           border: none;
//         }

//         .navbar-toggler:focus {
//           box-shadow: none;
//         }

//         @media (max-width: 991px) {
//           .navbar-collapse {
//             background: rgba(13, 36, 90, 0.95);
//             padding: 20px;
//             border-radius: 10px;
//             margin-top: 10px;
//           }

//           .navbar-nav {
//             gap: 15px;
//           }
//         }

//       `}</style>
//     </>
//   );
// }

// import { Link, useNavigate } from "react-router-dom";
// import { useEffect, useState } from "react";
// import logo from "../assets/logo.png";
// import NotificationBell from "../components/NotificationBell";

// export default function Navbar() {

//   const navigate = useNavigate();
//   const token = localStorage.getItem("token");

//   const [isOpen, setIsOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   const logout = () => {
//     const confirmLogout = window.confirm("Are you sure you want to logout?");
//     if (confirmLogout) {
//       localStorage.clear();
//       navigate("/");
//     }
//   };

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 50);
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <>
//       <nav
//         className={`navbar navbar-expand-lg fixed-top custom-navbar ${
//           scrolled ? "navbar-scrolled" : ""
//         }`}
//       >
//         <div className="container">

//           {/* LOGO */}
//           <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
//             <img src={logo} alt="MediCare+" height="45" />
//             <span className="brand-text">MediCare+</span>
//           </Link>

//           {/* MOBILE TOGGLE */}
//           <button
//             className="navbar-toggler"
//             type="button"
//             onClick={() => setIsOpen(!isOpen)}
//           >
//             <span className="navbar-toggler-icon"></span>
//           </button>

//           {/* NAV ITEMS */}
//           <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}>
//             <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-4">

//               <li className="nav-item">
//                 <Link className="nav-link nav-custom" to="/">
//                   Home
//                 </Link>
//               </li>

//               <li className="nav-item">
//                 <button className="contact-btn">
//                   Contact Us
//                 </button>
//               </li>

//               {!token && (
//                 <>
//                   <li className="nav-item">
//                     <Link className="nav-link nav-custom" to="/login">
//                       Login
//                     </Link>
//                   </li>

//                   <li className="nav-item">
//                     <Link className="btn btn-register px-4" to="/register">
//                       Register
//                     </Link>
//                   </li>
//                 </>
//               )}
//               {/* {token && <NotificationBell />} */}

//               {token && (
//                 <>
//                   {/* 🔔 Notification Bell */}
//                   <li className="nav-item">
//                     <NotificationBell />
//                   </li>

//                   <li className="nav-item">
//                     <Link className="nav-link nav-custom" to="/dashboard">
//                       Dashboard
//                     </Link>
//                   </li>

//                   <li className="nav-item">
//                     <button onClick={logout} className="btn btn-logout px-4">
//                       Logout
//                     </button>
//                   </li>
//                 </>
//               )}

//             </ul>
//           </div>
//         </div>
//       </nav>

//       {/* ================= STYLES ================= */}
//       <style>{`

//         .custom-navbar {
//           background: rgba(13, 36, 90, 0.95);
//           transition: all 0.4s ease;
//           padding: 12px 0;
//         }

//         .navbar-scrolled {
//           backdrop-filter: blur(12px);
//           box-shadow: 0 4px 20px rgba(0,0,0,0.15);
//         }

//         .brand-text {
//           font-weight: 700;
//           font-size: 1.3rem;
//           color: white;
//         }

//         .nav-custom {
//           color: white !important;
//           font-weight: 500;
//           transition: 0.3s;
//         }

//         .nav-custom:hover {
//           color: #20c997 !important;
//         }

//         .contact-btn {
//           background: linear-gradient(135deg, #f0820d, #20bbc9);
//           color: white;
//           border-radius: 30px;
//           border: none;
//           width: 120px;
//           height: 38px;
//           font-weight: 500;
//           transition: 0.3s;
//         }

//         .contact-btn:hover {
//           transform: translateY(-2px);
//           box-shadow: 0 8px 20px rgba(0,0,0,0.2);
//         }

//         .btn-register {
//           background: linear-gradient(135deg, #0dcaf0, #20c997);
//           color: white;
//           border-radius: 30px;
//           border: none;
//           transition: 0.3s;
//         }

//         .btn-register:hover {
//           transform: translateY(-2px);
//           box-shadow: 0 8px 20px rgba(0,0,0,0.2);
//         }

//         .btn-logout {
//           background: linear-gradient(135deg, #dc3545, #b02a37);
//           color: white;
//           border-radius: 30px;
//           border: none;
//           transition: 0.3s;
//         }

//         .btn-logout:hover {
//           transform: translateY(-2px);
//           box-shadow: 0 8px 20px rgba(0,0,0,0.2);
//         }

//         .navbar-toggler {
//           border: none;
//         }

//         .navbar-toggler:focus {
//           box-shadow: none;
//         }

//         @media (max-width: 991px) {

//           .navbar-collapse {
//             background: rgba(13, 36, 90, 0.95);
//             padding: 20px;
//             border-radius: 10px;
//             margin-top: 10px;
//           }

//           .navbar-nav {
//             gap: 15px;
//           }
//         }

//       `}</style>
//     </>
//   );
// }

import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import logo from "../assets/logo.png";
import NotificationBell from "../components/NotificationBell";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");
  const userName = localStorage.getItem("fullName") || "User";

  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const logout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (confirmLogout) {
      localStorage.clear();
      navigate("/");
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getInitials = (name) => {
    if (!name) return "U";
    return name.charAt(0).toUpperCase();
  };

  return (
    <nav
      className={`navbar navbar-expand-lg fixed-top custom-navbar ${
        scrolled ? "navbar-scrolled" : ""
      }`}
    >
      <div className="container">

        {/* LOGO */}
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <img src={logo} alt="MediCare+" height="45" />
          <span className="brand-text">MediCarePlus</span>
        </Link>

        {/* MOBILE TOGGLE */}
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* NAV ITEMS */}
        <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}>
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">

            <li className="nav-item">
              <Link className="nav-link nav-custom" to="/">
                <i className="bi bi-house-door me-1"></i>
                Home
              </Link>
            </li>

            <li className="nav-item">
              <button className="contact-btn">
                <i className="bi bi-headset me-1"></i>
                Contact Us
              </button>
            </li>

            {!token ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link nav-custom" to="/login">
                    <i className="bi bi-box-arrow-in-right me-1"></i>
                    Login
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="btn btn-register px-4" to="/register">
                    <i className="bi bi-person-plus me-1"></i>
                    Register
                  </Link>
                </li>
              </>
            ) : (
              <>
                {/* Notification Bell */}
                <li className="nav-item">
                  <NotificationBell />
                </li>

                {/* Dashboard Link */}
                <li className="nav-item">
                  <Link className="nav-link nav-custom" to="/dashboard">
                    <i className="bi bi-speedometer2 me-1"></i>
                    Dashboard
                  </Link>
                </li>

                {/* User Profile - Simplified */}
                <li className="nav-item dropdown">
                  <button
                    className="btn profile-btn dropdown-toggle"
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <span className="profile-initials">
                      {getInitials(userName)}
                    </span>
                    <span className="d-none d-lg-inline ms-2">{userName}</span>
                  </button>
                  <ul className="dropdown-menu dropdown-menu-end">
                    <li>
                      <span className="dropdown-item-text text-muted small">
                        <span className={`badge bg-${userRole === "SUPER_ADMIN" ? "danger" : 
                                                     userRole === "ADMIN" ? "primary" :
                                                     userRole === "DOCTOR" ? "success" : "info"} me-2`}>
                          {userRole}
                        </span>
                      </span>
                    </li>
                    <li><hr className="dropdown-divider" /></li>
                    <li>
                      <Link className="dropdown-item" to="/profile">
                        <i className="bi bi-person-circle me-2"></i>
                        Profile
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/settings">
                        <i className="bi bi-gear me-2"></i>
                        Settings
                      </Link>
                    </li>
                    <li><hr className="dropdown-divider" /></li>
                    <li>
                      <button className="dropdown-item text-danger" onClick={logout}>
                        <i className="bi bi-box-arrow-right me-2"></i>
                        Logout
                      </button>
                    </li>
                  </ul>
                </li>
              </>
            )}

          </ul>
        </div>
      </div>

      <style>{`
        .custom-navbar {
          background: linear-gradient(135deg, #0a1a3f 0%, #1a2b4c 100%);
          transition: all 0.4s ease;
          padding: 12px 0;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }

        .navbar-scrolled {
          background: rgba(10, 26, 63, 0.95);
          backdrop-filter: blur(10px);
        }

        .brand-text {
          font-weight: 700;
          font-size: 1.3rem;
          color: white;
        }

        .nav-custom {
          color: rgba(255,255,255,0.8) !important;
          font-weight: 500;
          transition: all 0.3s ease;
          padding: 8px 16px !important;
          border-radius: 30px;
        }

        .nav-custom:hover {
          color: white !important;
          background: rgba(255,255,255,0.1);
          transform: translateY(-2px);
        }

        .contact-btn {
          background: linear-gradient(135deg, #f0820d, #20bbc9);
          color: white;
          border-radius: 30px;
          border: none;
          padding: 8px 20px;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .contact-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(240,130,13,0.3);
        }

        .btn-register {
          background: linear-gradient(135deg, #0dcaf0, #20c997);
          color: white;
          border-radius: 30px;
          border: none;
          padding: 8px 25px !important;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .btn-register:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(13,202,240,0.3);
        }

        .profile-btn {
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.2);
          color: white;
          border-radius: 40px;
          padding: 5px 15px;
          display: flex;
          align-items: center;
        }

        .profile-btn:hover {
          background: rgba(255,255,255,0.2);
        }

        .profile-initials {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: linear-gradient(135deg, #0d6efd, #0b5ed7);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: 14px;
        }

        .dropdown-menu {
          border-radius: 15px;
          border: none;
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
          padding: 10px 0;
        }

        .dropdown-item {
          padding: 10px 20px;
          transition: all 0.2s ease;
        }

        .dropdown-item:hover {
          background: #f8f9fa;
          transform: translateX(5px);
        }

        .dropdown-item.text-danger:hover {
          background: #fff5f5;
        }

        .navbar-toggler {
          border: none;
          background: rgba(255,255,255,0.1);
        }

        .navbar-toggler:focus {
          box-shadow: none;
        }

        @media (max-width: 991px) {
          .navbar-collapse {
            background: linear-gradient(135deg, #0a1a3f, #1a2b4c);
            padding: 20px;
            border-radius: 15px;
            margin-top: 15px;
          }
          
          .navbar-nav {
            gap: 10px;
          }
        }
      `}</style>
    </nav>
  );
}