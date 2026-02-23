
// // // }
// // import { Link } from "react-router-dom";

// // export default function Home() {
// //   return (
// //     <div>

// //       {/* HERO SECTION */}
// //       <section className="hero-apollo">
// //         <div className="container">
// //           <div className="row align-items-center">

// //             <div className="col-lg-6 text-start">
// //               <h1 className="hero-title">
// //                 Consult Our Trusted Surgeons,
// //                 <span className="highlight"> Book an Appointment</span>
// //               </h1>
// //               <p className="hero-sub">
// //                 The best of modern healthcare to ensure you stay healthy, always.
// //               </p>
// //             </div>

// //             <div className="col-lg-6 text-center">
// //               <img
// //                 src="https://images.unsplash.com/photo-1582750433449-648ed127bb54"
// //                 className="img-fluid hero-doctor"
// //                 alt="Doctor"
// //               />
// //             </div>

// //           </div>
// //         </div>
// //       </section>

// //       {/* BOOK APPOINTMENT BOX */}
// //       <section className="appointment-box">
// //         <div className="container">
// //           <div className="card shadow p-4">
// //             <h4 className="mb-3">Book an Appointment</h4>
// //             <div className="row g-3">
// //               <div className="col-md-3">
// //                 <input className="form-control" placeholder="Enter Name" />
// //               </div>
// //               <div className="col-md-3">
// //                 <select className="form-control">
// //                   <option>Pune</option>
// //                   <option>Mumbai</option>
// //                 </select>
// //               </div>
// //               <div className="col-md-3">
// //                 <input className="form-control" placeholder="Phone Number" />
// //               </div>
// //               <div className="col-md-3">
// //                 <button className="btn btn-warning w-100">
// //                   Submit
// //                 </button>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* CENTRES OF EXCELLENCE */}
// //       <section className="py-5 text-center">
// //         <div className="container">
// //           <h2 className="fw-bold mb-2">
// //             Centres Of <span className="highlight">Excellence</span>
// //           </h2>
// //           <p className="text-muted mb-5">
// //             Combining the best specialists and equipment to provide world-class care.
// //           </p>

// //           <div className="row g-4">
// //             {[
// //               { name: "Cardiology", color: "#f8d7da" },
// //               { name: "Orthopedics", color: "#fff3cd" },
// //               { name: "Oncology", color: "#d4edda" },
// //               { name: "Neurology", color: "#e2d9f3" },
// //               { name: "Gastroenterology", color: "#d1ecf1" },
// //               { name: "Urology", color: "#d6e9f9" },
// //             ].map((item, index) => (
// //               <div key={index} className="col-lg-4 col-md-6">
// //                 <div
// //                   className="special-card p-4"
// //                   style={{ background: item.color }}
// //                 >
// //                   <h5>{item.name}</h5>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* PROCEDURE SECTION */}
// //       <section className="procedure-section py-5">
// //         <div className="container">
// //           <div className="row align-items-center">

// //             <div className="col-lg-6">
// //               <img
// //                 src="https://images.unsplash.com/photo-1576091160550-2173dba999ef"
// //                 className="img-fluid rounded shadow"
// //                 alt="Patient Care"
// //               />
// //             </div>

// //             <div className="col-lg-6">
// //               <h3>
// //                 Advised a <span className="highlight">Procedure or Surgery?</span>
// //               </h3>
// //               <p>
// //                 Be price assured for your treatment! Our expert doctors
// //                 provide personalized consultation and advanced treatment
// //                 facilities.
// //               </p>

// //               <Link to="/login" className="btn btn-primary px-4 mt-3">
// //                 Book Consultation
// //               </Link>
// //             </div>

// //           </div>
// //         </div>
// //       </section>

// //       {/* CTA SECTION */}
// //       <section className="cta-premium text-white text-center py-5">
// //         <div className="container">
// //           <h4>Need a Doctor for Check-up?</h4>
// //           <h3 className="fw-bold">
// //             Just Make An Appointment & You're Done!
// //           </h3>
// //           <Link to="/login" className="btn btn-light mt-3 px-4">
// //             Book Appointment
// //           </Link>
// //         </div>
// //       </section>

// //       {/* FOOTER */}
// //       <footer className="bg-dark text-white text-center py-3">
// //         © 2026 MediCare+ | Enterprise Hospital Management System
// //       </footer>

// //       {/* CUSTOM STYLES */}
// //       <style>{`

// //         .hero-apollo {
// //           background: #eaf4fb;
// //           padding: 100px 0 60px 0;
// //         }

// //         .hero-title {
// //           font-size: 2.8rem;
// //           font-weight: 700;
// //         }

// //         .highlight {
// //           color: #f4a300;
// //         }

// //         .hero-sub {
// //           margin-top: 15px;
// //           color: #555;
// //         }

// //         .hero-doctor {
// //           max-height: 400px;
// //         }

// //         .appointment-box {
// //           margin-top: -40px;
// //         }

// //         .special-card {
// //           border-radius: 12px;
// //           transition: 0.3s;
// //           cursor: pointer;
// //         }

// //         .special-card:hover {
// //           transform: translateY(-8px);
// //           box-shadow: 0 10px 25px rgba(0,0,0,0.1);
// //         }

// //         .procedure-section {
// //           background: #f8f9fa;
// //         }

// //         .cta-premium {
// //           background: linear-gradient(135deg, #0093e9, #00c6ff);
// //         }

// //         @media (max-width: 768px) {
// //           .hero-title {
// //             font-size: 2rem;
// //           }
// //         }

// //       `}</style>

// //     </div>
// //   );
// // }
// import { Link, useNavigate } from "react-router-dom";
// import { useEffect, useState } from "react";
// import logo from "../assets/logo.png";

// export default function Navbar() {
//   const navigate = useNavigate();
//   const token = localStorage.getItem("token");

//   const [isOpen, setIsOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const [theme, setTheme] = useState(
//     localStorage.getItem("theme") || "light"
//   );

//   // Apply theme on load & change
//   useEffect(() => {
//     document.documentElement.setAttribute("data-theme", theme);
//     localStorage.setItem("theme", theme);
//   }, [theme]);

//   // Navbar scroll effect
//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 50);
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const toggleTheme = () => {
//     setTheme(theme === "light" ? "dark" : "light");
//   };

//   const logout = () => {
//     localStorage.clear();
//     navigate("/");
//   };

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
//             <img src={logo} alt="MediCare+" height="40" />
//             <span className="brand-text">MediCare+</span>
//           </Link>

//           {/* MOBILE BUTTON */}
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

//               {/* THEME TOGGLE */}
//               <li className="nav-item">
//                 <button onClick={toggleTheme} className="btn btn-theme">
//                   {theme === "light" ? "🌙" : "☀️"}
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

//       {/* STYLES */}
//       <style>{`

//         .custom-navbar {
//           background: transparent;
//           transition: 0.4s;
//           padding: 12px 0;
//         }

//         .navbar-scrolled {
//           background: rgba(13, 36, 90, 0.95);
//           backdrop-filter: blur(12px);
//           box-shadow: 0 4px 20px rgba(0,0,0,0.15);
//         }

//         .brand-text {
//           font-weight: 700;
//           font-size: 1.2rem;
//           color: var(--text-color);
//         }

//         .nav-custom {
//           color: var(--text-color) !important;
//           font-weight: 500;
//           position: relative;
//         }

//         .nav-custom:hover {
//           color: var(--secondary-color) !important;
//         }

//         .btn-register {
//           background: linear-gradient(135deg, #0dcaf0, #20c997);
//           color: white;
//           border-radius: 25px;
//           border: none;
//         }

//         .btn-logout {
//           background: linear-gradient(135deg, #dc3545, #b02a37);
//           color: white;
//           border-radius: 25px;
//           border: none;
//         }

//         .btn-theme {
//           background: var(--secondary-color);
//           border: none;
//           border-radius: 20px;
//           padding: 5px 12px;
//         }

//         @media (max-width: 991px) {
//           .navbar-collapse {
//             background: var(--card-bg);
//             padding: 20px;
//             border-radius: 10px;
//             margin-top: 10px;
//           }
//         }

//       `}</style>
//     </>
//   );
// }
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>

      {/* HERO SECTION */}
      <section className="hero-apollo">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-lg-6 text-start">
              <h1 className="hero-title">
                Consult Our Trusted Surgeons,
                <span className="highlight"> Book an Appointment</span>
              </h1>
              <p className="hero-sub">
                The best of modern healthcare to ensure you stay healthy, always.
              </p>
            </div>

            <div className="col-lg-6 text-center">
              <img
                src="https://images.unsplash.com/photo-1582750433449-648ed127bb54"
                className="img-fluid hero-doctor"
                alt="Doctor"
              />
            </div>

          </div>
        </div>
      </section>

      {/* BOOK APPOINTMENT BOX */}
      <section className="appointment-box">
        <div className="container">
          <div className="card shadow p-4">
            <h4 className="mb-3">Book an Appointment</h4>
            <div className="row g-3">
              <div className="col-md-3">
                <input className="form-control" placeholder="Enter Name" />
              </div>
              <div className="col-md-3">
                <select className="form-control">
                  <option>Pune</option>
                  <option>Mumbai</option>
                </select>
              </div>
              <div className="col-md-3">
                <input className="form-control" placeholder="Phone Number" />
              </div>
              <div className="col-md-3">
                <button className="btn btn-warning w-100">
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CENTRES OF EXCELLENCE */}
      <section className="py-5 text-center">
        <div className="container">
          <h2 className="fw-bold mb-2">
            Centres Of <span className="highlight">Excellence</span>
          </h2>
          <p className="text-muted mb-5">
            Combining the best specialists and equipment to provide world-class care.
          </p>

          <div className="row g-4">
            {[
              { name: "Cardiology", color: "#f8d7da" },
              { name: "Orthopedics", color: "#fff3cd" },
              { name: "Oncology", color: "#d4edda" },
              { name: "Neurology", color: "#e2d9f3" },
              { name: "Gastroenterology", color: "#d1ecf1" },
              { name: "Urology", color: "#d6e9f9" },
            ].map((item, index) => (
              <div key={index} className="col-lg-4 col-md-6">
                <div
                  className="special-card p-4"
                  style={{ background: item.color }}
                >
                  <h5>{item.name}</h5>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCEDURE SECTION */}
      <section className="procedure-section py-5">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef"
                className="img-fluid rounded shadow"
                alt="Patient Care"
              />
            </div>

            <div className="col-lg-6">
              <h3>
                Advised a <span className="highlight">Procedure or Surgery?</span>
              </h3>
              <p>
                Be price assured for your treatment! Our expert doctors
                provide personalized consultation and advanced treatment
                facilities.
              </p>

              <Link to="/login" className="btn btn-primary px-4 mt-3">
                Book Consultation
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="cta-premium text-white text-center py-5">
        <div className="container">
          <h4>Need a Doctor for Check-up?</h4>
          <h3 className="fw-bold">
            Just Make An Appointment & You're Done!
          </h3>
          <Link to="/login" className="btn btn-light mt-3 px-4">
            Book Appointment
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-dark text-white text-center py-3">
        © 2026 MediCare+ | Enterprise Hospital Management System
      </footer>

      {/* CUSTOM STYLES */}
      <style>{`

        .hero-apollo {
          background: #eaf4fb;
          padding: 100px 0 60px 0;
        }

        .hero-title {
          font-size: 2.8rem;
          font-weight: 700;
        }

        .highlight {
          color: #f4a300;
        }

        .hero-sub {
          margin-top: 15px;
          color: #555;
        }

        .hero-doctor {
          max-height: 400px;
        }

        .appointment-box {
          margin-top: -40px;
        }

        .special-card {
          border-radius: 12px;
          transition: 0.3s;
          cursor: pointer;
        }

        .special-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        }

        .procedure-section {
          background: #f8f9fa;
        }

        .cta-premium {
          background: linear-gradient(135deg, #0093e9, #00c6ff);
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 2rem;
          }
        }

      `}</style>

    </div>
  );
}