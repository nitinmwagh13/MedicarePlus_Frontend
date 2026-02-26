
// import { Link, useNavigate } from 'react-router-dom'

// export default function Navbar() {
//   const navigate = useNavigate()
//   const token = localStorage.getItem('token')

//   const logout = () => {
//     localStorage.clear()
//     navigate('/')
//   }

//   return (
//     <nav className="navbar">
//       <h2>MediCare+</h2>
//       <div>
//         <Link to="/">Home</Link>
//         {!token && <Link to="/login">Login</Link>}
//         {!token && <Link to="/register">Register</Link>}
//         {token && <Link to="/dashboard">Dashboard</Link>}
//         {token && <button onClick={logout}>Logout</button>}
//       </div>
//     </nav>
//   )
// }
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import logo from "../assets/logo.png";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`navbar navbar-expand-lg fixed-top custom-navbar ${
          scrolled ? "navbar-scrolled" : ""
        }`}
      >
        <div className="container">

          {/* LOGO + BRAND */}
          <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
            <img src={logo} alt="MediCare+" height="45" />
            <span className="brand-text">MediCare+</span>
          </Link>

          {/* MOBILE TOGGLE */}
          <button
            className="navbar-toggler"
            type="button"
            onClick={() => setIsOpen(!isOpen)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* NAV LINKS */}
          <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}>
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-4">

              <li className="nav-item">
                <Link className="nav-link nav-custom" to="/">
                  Home
                </Link>
              </li>

              {!token && (
                <>
                  <li className="nav-item">
                    <Link className="nav-link nav-custom" to="/login">
                      Login
                    </Link>
                  </li>

                  <li className="nav-item">
                    <Link className="btn btn-register px-4" to="/register">
                      Register
                    </Link>
                  </li>
                </>
              )}

              {token && (
                <>
                  <li className="nav-item">
                    <Link className="nav-link nav-custom" to="/dashboard">
                      Dashboard
                    </Link>
                  </li>

                  <li className="nav-item">
                    <button onClick={logout} className="btn btn-logout px-4">
                      Logout
                    </button>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </nav>

      {/* CUSTOM STYLES */}
      <style>{`

        .custom-navbar {
          background: rgba(13, 36, 90, 0.95);
          transition: all 0.4s ease;
          padding: 12px 0;
        }

        .navbar-scrolled {
          background: rgba(13, 36, 90, 0.95);
          backdrop-filter: blur(12px);
          box-shadow: 0 4px 20px rgba(0,0,0,0.15);
        }

        .brand-text {
          font-weight: 700;
          font-size: 1.3rem;
          color: white;
        }

        .nav-custom {
          color: white !important;
          font-weight: 500;
          position: relative;
          transition: all 0.3s ease;
        }

        .nav-custom::after {
          content: "";
          position: absolute;
          width: 0;
          height: 2px;
          background: #181817;
          left: 0;
          bottom: 0;
          transition: width 0.3s ease;
        }

        .nav-custom:hover::after {
          width: 100%;
        }

        .nav-custom:hover {
          color: #1e1d1b !important;
        }

        .btn-register {
          background: linear-gradient(135deg, #0dcaf0, #20c997);
          color: white;
          border-radius: 30px;
          border: none;
          transition: 0.3s;
        }

        .btn-register:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(0,0,0,0.2);
        }

        .btn-logout {
          background: linear-gradient(135deg, #dc3545, #b02a37);
          color: white;
          border-radius: 30px;
          border: none;
          transition: 0.3s;
        }

        .btn-logout:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(0,0,0,0.2);
        }

        .navbar-toggler {
          border: none;
        }

        .navbar-toggler:focus {
          box-shadow: none;
        }

        @media (max-width: 991px) {
          .navbar-collapse {
            background: rgba(13, 36, 90, 0.95);
            padding: 20px;
            border-radius: 10px;
            margin-top: 10px;
          }

          .navbar-nav {
            gap: 15px;
          }
        }

      `}</style>
    </>
  );
}