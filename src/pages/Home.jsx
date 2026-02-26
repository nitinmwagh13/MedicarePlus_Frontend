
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
            {/* PROFESSIONAL FOOTER */}
      <footer className="footer-professional text-white pt-5 pb-3">
        <div className="container">
          <div className="row">

            {/* Company Info */}
            <div className="col-lg-4 col-md-6 mb-4">
              <h5 className="fw-bold">MediCare+</h5>
              <p className="footer-text">
                MediCare+ is an enterprise-level healthcare and appointment 
                management platform providing trusted medical services, 
                seamless bookings, and world-class patient care.
              </p>
            </div>

            {/* Quick Links */}
            <div className="col-lg-2 col-md-6 mb-4">
              <h6 className="fw-bold">Quick Links</h6>
              <ul className="list-unstyled footer-links">
                <li><Link to="/" className="footer-link">Home</Link></li>
                <li><Link to="/login" className="footer-link">Login</Link></li>
                <li><Link to="/register" className="footer-link">Register</Link></li>
                <li><Link to="/about" className="footer-link">About Us</Link></li>
              </ul>
            </div>

            {/* Services */}
            <div className="col-lg-3 col-md-6 mb-4">
              <h6 className="fw-bold">Our Services</h6>
              <ul className="list-unstyled footer-links">
                <li>Online Appointment Booking</li>
                <li>Doctor Consultation</li>
                <li>Health Checkups</li>
                <li>Emergency Support</li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="col-lg-3 col-md-6 mb-4">
              <h6 className="fw-bold">Contact Us</h6>
              <p className="mb-1">📍 Pune & Mumbai, India</p>
              <p className="mb-1">📞 +91 7620036157</p>
              <p className="mb-1">✉ support@medicareplus.com</p>

              <div className="social-icons mt-3">
                <i className="bi bi-facebook me-3"></i>
                <i className="bi bi-linkedin me-3"></i>
                <i className="bi bi-twitter"></i>
              </div>
            </div>

          </div>

          <hr className="footer-divider" />

          <div className="text-center small">
            © 2026 MediCare+ | All Rights Reserved | Enterprise Healthcare Platform
          </div>
        </div>
      </footer>

      {/* CUSTOM STYLES */}
      <style>{`

              .footer-professional {
          background-color: #0d1b2a;
        }

        .footer-text {
          color: #cbd5e1;
          font-size: 0.95rem;
        }

        .footer-links li {
          margin-bottom: 8px;
          color: #cbd5e1;
          cursor: pointer;
        }

        .footer-link {
          text-decoration: none;
          color: #cbd5e1;
        }

        .footer-link:hover {
          color: #f4a300;
        }

        .footer-divider {
          border-color: rgba(255,255,255,0.2);
        }

        .social-icons i {
          font-size: 1.2rem;
          cursor: pointer;
          transition: 0.3s;
        }

        .social-icons i:hover {
          color: #f4a300;
        }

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
// import { Link } from "react-router-dom";
// import { FaHeartbeat, FaBone, FaBrain, FaStethoscope, FaUserMd, FaHospital } from "react-icons/fa";

// export default function Home() {
//   return (
//     <div>

//       {/* ================= HERO SECTION ================= */}
//       <section className="hero-modern">
//         <div className="container">
//           <div className="row align-items-center">

//             <div className="col-lg-6 text-start text-white">
//               <h1 className="hero-title">
//                 Advanced Healthcare for a
//                 <span className="highlight"> Healthier Tomorrow</span>
//               </h1>
//               <p className="hero-sub">
//                 Trusted by thousands of patients. Book appointments with top specialists instantly.
//               </p>

//               <div className="mt-4">
//                 <Link to="/login" className="btn btn-warning px-4 me-3">
//                   Book Now
//                 </Link>
//                 <Link to="/login" className="btn btn-outline-light px-4">
//                   Learn More
//                 </Link>
//               </div>
//             </div>

//             <div className="col-lg-6 text-center">
//               <img
//                 src="https://images.unsplash.com/photo-1582750433449-648ed127bb54"
//                 className="img-fluid hero-img"
//                 alt="Doctor"
//               />
//             </div>

//           </div>
//         </div>
//       </section>

//       {/* ================= APPOINTMENT CARD ================= */}
//       <section className="appointment-section">
//         <div className="container">
//           <div className="appointment-card shadow-lg">
//             <h4 className="mb-4 text-center fw-bold">Quick Appointment</h4>

//             <div className="row g-3">
//               <div className="col-md-3">
//                 <input className="form-control" placeholder="Full Name" />
//               </div>
//               <div className="col-md-3">
//                 <input className="form-control" placeholder="Phone Number" />
//               </div>
//               <div className="col-md-3">
//                 <select className="form-control">
//                   <option>Select City</option>
//                   <option>Pune</option>
//                   <option>Mumbai</option>
//                 </select>
//               </div>
//               <div className="col-md-3">
//                 <button className="btn btn-primary w-100">
//                   Submit
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ================= STATS SECTION ================= */}
//       <section className="stats-section text-center py-5">
//         <div className="container">
//           <div className="row">
//             <div className="col-md-3">
//               <h2>15+</h2>
//               <p>Years Experience</p>
//             </div>
//             <div className="col-md-3">
//               <h2>50+</h2>
//               <p>Expert Doctors</p>
//             </div>
//             <div className="col-md-3">
//               <h2>10K+</h2>
//               <p>Happy Patients</p>
//             </div>
//             <div className="col-md-3">
//               <h2>24/7</h2>
//               <p>Emergency Support</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ================= CENTRES ================= */}
//       <section className="py-5 text-center bg-light">
//         <div className="container">
//           <h2 className="fw-bold mb-5">
//             Our Medical <span className="highlight">Specialties</span>
//           </h2>

//           <div className="row g-4">
//             {[
//               { name: "Cardiology", icon: <FaHeartbeat /> },
//               { name: "Orthopedics", icon: <FaBone /> },
//               { name: "Neurology", icon: <FaBrain /> },
//               { name: "General Medicine", icon: <FaStethoscope /> },
//               { name: "Expert Surgeons", icon: <FaUserMd /> },
//               { name: "Modern Facilities", icon: <FaHospital /> },
//             ].map((item, index) => (
//               <div key={index} className="col-lg-4 col-md-6">
//                 <div className="special-card p-4">
//                   <div className="icon">{item.icon}</div>
//                   <h5 className="mt-3">{item.name}</h5>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ================= CTA ================= */}
//       <section className="cta-section text-white text-center py-5">
//         <div className="container">
//           <h2 className="fw-bold">Need Expert Consultation?</h2>
//           <p>Book your appointment in less than 60 seconds.</p>
//           <Link to="/login" className="btn btn-light px-4 mt-3">
//             Get Started
//           </Link>
//         </div>
//       </section>

//       {/* ================= FOOTER ================= */}
//       <footer className="footer-modern text-white pt-5 pb-3">
//         <div className="container">
//           <div className="row">

//             <div className="col-md-4">
//               <h5>MediCare+</h5>
//               <p>
//                 Enterprise-grade Appointment & Hospital Management System
//                 delivering seamless healthcare solutions.
//               </p>
//             </div>

//             <div className="col-md-2">
//               <h6>Company</h6>
//               <ul>
//                 <li>About</li>
//                 <li>Services</li>
//                 <li>Doctors</li>
//                 <li>Contact</li>
//               </ul>
//             </div>

//             <div className="col-md-3">
//               <h6>Support</h6>
//               <ul>
//                 <li>Help Center</li>
//                 <li>Privacy Policy</li>
//                 <li>Terms</li>
//                 <li>FAQs</li>
//               </ul>
//             </div>

//             <div className="col-md-3">
//               <h6>Contact</h6>
//               <p>Email: support@medicareplus.com</p>
//               <p>Phone: +91 9876543210</p>
//             </div>

//           </div>

//           <hr className="bg-light" />
//           <div className="text-center">
//             © 2026 MediCare+ | Designed with Enterprise Standards
//           </div>
//         </div>
//       </footer>

//       {/* ================= STYLES ================= */}
//       <style>{`

//         .hero-modern {
//           background: linear-gradient(135deg, #0f2027, #203a43, #2c5364);
//           padding: 120px 0 80px;
//         }

//         .hero-title {
//           font-size: 2.8rem;
//           font-weight: 700;
//         }

//         .hero-img {
//           max-height: 420px;
//           border-radius: 15px;
//         }

//         .highlight {
//           color: #ffc107;
//         }

//         .appointment-section {
//           margin-top: -60px;
//         }

//         .appointment-card {
//           background: #ffffff;
//           padding: 30px;
//           border-radius: 15px;
//         }

//         .stats-section h2 {
//           font-weight: 700;
//           color: #0d6efd;
//         }

//         .special-card {
//           background: white;
//           border-radius: 15px;
//           transition: 0.3s;
//           box-shadow: 0 8px 20px rgba(0,0,0,0.05);
//         }

//         .special-card:hover {
//           transform: translateY(-10px);
//           box-shadow: 0 12px 30px rgba(0,0,0,0.1);
//         }

//         .icon {
//           font-size: 30px;
//           color: #0d6efd;
//         }

//         .cta-section {
//           background: linear-gradient(135deg, #0093e9, #00c6ff);
//         }

//         .footer-modern {
//           background: #111827;
//         }

//         .footer-modern ul {
//           list-style: none;
//           padding: 0;
//         }

//         .footer-modern ul li {
//           margin-bottom: 8px;
//           cursor: pointer;
//           transition: 0.3s;
//         }

//         .footer-modern ul li:hover {
//           color: #ffc107;
//         }

//       `}</style>

//     </div>
//   );
// }