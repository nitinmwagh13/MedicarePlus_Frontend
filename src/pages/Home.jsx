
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
                src="https://plus.unsplash.com/premium_photo-1663013439760-cb73ca606ae1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjJ8fGhvc3BpdGFsJTIwc3RhZmYlMjBkZXNrdG9wfGVufDB8fDB8fHww"
                className="img-fluid hero-doctor"
                alt="Doctor"
                style={{borderRadius:"40px", marginTop:'40px'}}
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


// import { Link, useNavigate } from "react-router-dom";
// import { useState, useEffect } from "react";
// import Navbar from "../layout/Navbar";

// export default function Home() {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     name: "",
//     phone: ""
//   });
//   const [stats, setStats] = useState({
//     doctors: 50,
//     patients: 5000,
//     appointments: 10000,
//     satisfaction: 98
//   });

//   const [animateStats, setAnimateStats] = useState(false);

//   useEffect(() => {
//     // Trigger stat animation when component mounts
//     setAnimateStats(true);
    
//     // Animate stats counting
//     const interval = setInterval(() => {
//       setStats(prev => ({
//         doctors: prev.doctors < 50 ? prev.doctors + 1 : 50,
//         patients: prev.patients < 5000 ? prev.patients + 100 : 5000,
//         appointments: prev.appointments < 10000 ? prev.appointments + 200 : 10000,
//         satisfaction: prev.satisfaction < 98 ? prev.satisfaction + 2 : 98
//       }));
//     }, 50);

//     setTimeout(() => clearInterval(interval), 2000);

//     return () => clearInterval(interval);
//   }, []);

//   const handleInputChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleQuickBook = (e) => {
//     e.preventDefault();
//     // Navigate to booking page with pre-filled data
//     navigate("/patient/book", { state: formData });
//   };

//   const services = [
//     {
//       icon: "🏥",
//       title: "Online Appointment Booking",
//       description: "Book appointments with top specialists instantly",
//       color: "#4f46e5"
//     },
//     {
//       icon: "👨‍⚕️",
//       title: "Doctor Consultation",
//       description: "Video/audio consultation from home",
//       color: "#16a34a"
//     },
//     {
//       icon: "🩺",
//       title: "Health Checks",
//       description: "Regular health checkup packages",
//       color: "#9333ea"
//     },
//     {
//       icon: "🚑",
//       title: "Emergency Support",
//       description: "24/7 emergency medical assistance",
//       color: "#dc2626"
//     }
//   ];

//   const specialties = [
//     { name: "Cardiology", icon: "❤️", doctors: 12, color: "#ef4444" },
//     { name: "Orthopedics", icon: "🦴", doctors: 8, color: "#3b82f6" },
//     { name: "Oncology", icon: "🎗️", doctors: 10, color: "#8b5cf6" },
//     { name: "Neurology", icon: "🧠", doctors: 7, color: "#10b981" },
//     { name: "Gastroenterology", icon: "🫁", doctors: 6, color: "#f59e0b" },
//     { name: "Urology", icon: "🫀", doctors: 5, color: "#ec4899" }
//   ];

//   const testimonials = [
//     {
//       name: "Rahul Sharma",
//       role: "Patient",
//       content: "Excellent service! The doctors are very professional and caring. Appointment booking was seamless.",
//       rating: 5,
//       image: "👨"
//     },
//     {
//       name: "Priya Patel",
//       role: "Patient",
//       content: "Very satisfied with the consultation. The platform is easy to use and doctors are highly qualified.",
//       rating: 5,
//       image: "👩"
//     },
//     {
//       name: "Dr. Amit Kumar",
//       role: "Cardiologist",
//       content: "Great platform for managing appointments and patient records. Very efficient system.",
//       rating: 5,
//       image: "👨‍⚕️"
//     }
//   ];

//   return (
//     <>
//       <Navbar />
      
//       {/* Hero Section */}
//       <section className="hero-section">
//         <div className="hero-overlay"></div>
//         <div className="hero-particles">
//           {[...Array(20)].map((_, i) => (
//             <div key={i} className="particle" style={{
//               left: `${Math.random() * 100}%`,
//               top: `${Math.random() * 100}%`,
//               animationDelay: `${Math.random() * 5}s`,
//               animationDuration: `${5 + Math.random() * 5}s`
//             }}></div>
//           ))}
//         </div>
//         <div className="container">
//           <div className="row min-vh-100 align-items-center">
//             <div className="col-lg-7 hero-content" data-aos="fade-right">
//               <div className="badge-container">
//                 <span className="hero-badge">
//                   <span className="badge-pulse"></span>
//                   Trusted by 5000+ Patients
//                 </span>
//               </div>
//               <h1 className="hero-title">
//                 Consult Our <span className="gradient-text">Trusted Surgeons</span>
//                 <br />Book an Appointment
//               </h1>
//               <p className="hero-subtitle">
//                 The best of modern healthcare to ensure you stay healthy, always. 
//                 Connect with top specialists and get personalized care.
//               </p>
              
//               {/* Quick Stats */}
//               <div className="stats-container">
//                 <div className="stat-item">
//                   <div className="stat-number">{animateStats ? stats.doctors : 0}+</div>
//                   <div className="stat-label">Expert Doctors</div>
//                 </div>
//                 <div className="stat-item">
//                   <div className="stat-number">{animateStats ? stats.patients : 0}+</div>
//                   <div className="stat-label">Happy Patients</div>
//                 </div>
//                 <div className="stat-item">
//                   <div className="stat-number">{animateStats ? stats.appointments : 0}+</div>
//                   <div className="stat-label">Appointments</div>
//                 </div>
//                 <div className="stat-item">
//                   <div className="stat-number">{animateStats ? stats.satisfaction : 0}%</div>
//                   <div className="stat-label">Satisfaction</div>
//                 </div>
//               </div>

//               {/* CTA Buttons */}
//               <div className="cta-container">
//                 <Link to="/patient/book" className="btn btn-primary btn-lg">
//                   <span>Book Appointment</span>
//                   <i className="bi bi-arrow-right"></i>
//                 </Link>
//                 <Link to="/doctors" className="btn btn-outline-light btn-lg">
//                   <span>Find a Doctor</span>
//                 </Link>
//               </div>
//             </div>

//             <div className="col-lg-5" data-aos="fade-left">
//               {/* Quick Booking Card */}
//               <div className="booking-card">
//                 <div className="card-header">
//                   <h3>Quick Appointment</h3>
//                   <p>Book in under 30 seconds</p>
//                 </div>
//                 <form onSubmit={handleQuickBook}>
//                   <div className="form-group">
//                     <label>
//                       <i className="bi bi-person"></i>
//                       Your Name
//                     </label>
//                     <input
//                       type="text"
//                       name="name"
//                       className="form-control"
//                       placeholder="Enter your full name"
//                       value={formData.name}
//                       onChange={handleInputChange}
//                       required
//                     />
//                   </div>
//                   <div className="form-group">
//                     <label>
//                       <i className="bi bi-telephone"></i>
//                       Phone Number
//                     </label>
//                     <input
//                       type="tel"
//                       name="phone"
//                       className="form-control"
//                       placeholder="Enter your phone number"
//                       value={formData.phone}
//                       onChange={handleInputChange}
//                       required
//                     />
//                   </div>
//                   <button type="submit" className="btn-submit">
//                     <span>Book Now</span>
//                     <i className="bi bi-calendar-check"></i>
//                   </button>
//                 </form>
//                 <p className="card-footer-text">
//                   <i className="bi bi-shield-check"></i>
//                   Your data is safe & secure
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Services Section */}
//       <section className="services-section">
//         <div className="container">
//           <div className="section-header text-center" data-aos="fade-up">
//             <span className="section-badge">Our Services</span>
//             <h2 className="section-title">
//               Comprehensive Healthcare <span className="gradient-text">Solutions</span>
//             </h2>
//             <p className="section-subtitle">
//               We provide complete healthcare services with expert doctors and modern facilities
//             </p>
//           </div>

//           <div className="row g-4">
//             {services.map((service, index) => (
//               <div key={index} className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay={index * 100}>
//                 <div className="service-card" style={{ '--card-color': service.color }}>
//                   <div className="service-icon" style={{ background: `${service.color}15` }}>
//                     <span>{service.icon}</span>
//                   </div>
//                   <h3>{service.title}</h3>
//                   <p>{service.description}</p>
//                   <Link to="/services" className="service-link">
//                     Learn More <i className="bi bi-arrow-right"></i>
//                   </Link>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Specialties Section */}
//       <section className="specialties-section">
//         <div className="container">
//           <div className="section-header text-center" data-aos="fade-up">
//             <span className="section-badge">Centres of Excellence</span>
//             <h2 className="section-title">
//               World-Class <span className="gradient-text">Specialties</span>
//             </h2>
//             <p className="section-subtitle">
//               Continuing the best specialists and equipment to provide world-class care
//             </p>
//           </div>

//           <div className="row g-4">
//             {specialties.map((specialty, index) => (
//               <div key={index} className="col-lg-4 col-md-6" data-aos="zoom-in" data-aos-delay={index * 100}>
//                 <div className="specialty-card">
//                   <div className="specialty-icon" style={{ background: `${specialty.color}15` }}>
//                     <span>{specialty.icon}</span>
//                   </div>
//                   <div className="specialty-content">
//                     <h3>{specialty.name}</h3>
//                     <p>{specialty.doctors}+ Specialists</p>
//                   </div>
//                   <div className="specialty-arrow">
//                     <i className="bi bi-arrow-right"></i>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Procedure CTA Section */}
//       <section className="procedure-cta">
//         <div className="container">
//           <div className="cta-card" data-aos="fade-up">
//             <div className="row align-items-center">
//               <div className="col-lg-7">
//                 <h2>Advised a Procedure or Surgery?</h2>
//                 <p>Be price assured for your treatment. Our expert doctors provide personalized consultation and advanced treatment facilities with transparent pricing.</p>
//                 <div className="features-list">
//                   <div className="feature-item">
//                     <i className="bi bi-check-circle-fill"></i>
//                     <span>Price Assured Treatment</span>
//                   </div>
//                   <div className="feature-item">
//                     <i className="bi bi-check-circle-fill"></i>
//                     <span>Expert Consultation</span>
//                   </div>
//                   <div className="feature-item">
//                     <i className="bi bi-check-circle-fill"></i>
//                     <span>Advanced Facilities</span>
//                   </div>
//                 </div>
//                 <Link to="/consultation" className="btn btn-light btn-lg">
//                   Book Consultation
//                   <i className="bi bi-arrow-right"></i>
//                 </Link>
//               </div>
//               <div className="col-lg-5 text-center">
//                 <div className="procedure-image">
//                   <img src="https://img.freepik.com/free-photo/young-handsome-physician-medical-robe-with-stethoscope_1303-17818.jpg" 
//                        alt="Doctor Consultation" 
//                        className="img-fluid rounded-circle"
//                        style={{ maxWidth: '300px', boxShadow: '0 20px 40px rgba(0,0,0,0.2)' }} />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Testimonials Section */}
//       <section className="testimonials-section">
//         <div className="container">
//           <div className="section-header text-center" data-aos="fade-up">
//             <span className="section-badge">Testimonials</span>
//             <h2 className="section-title">
//               What Our <span className="gradient-text">Patients Say</span>
//             </h2>
//           </div>

//           <div className="row g-4">
//             {testimonials.map((testimonial, index) => (
//               <div key={index} className="col-lg-4" data-aos="fade-up" data-aos-delay={index * 100}>
//                 <div className="testimonial-card">
//                   <div className="rating">
//                     {[...Array(testimonial.rating)].map((_, i) => (
//                       <i key={i} className="bi bi-star-fill"></i>
//                     ))}
//                   </div>
//                   <p className="content">"{testimonial.content}"</p>
//                   <div className="user-info">
//                     <div className="user-avatar">
//                       <span>{testimonial.image}</span>
//                     </div>
//                     <div>
//                       <h4>{testimonial.name}</h4>
//                       <p>{testimonial.role}</p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Final CTA Section */}
//       <section className="final-cta">
//         <div className="container">
//           <div className="cta-content text-center" data-aos="fade-up">
//             <h2>Need a Doctor for Check-up?</h2>
//             <p className="lead">Just Make An Appointment & You're Done!</p>
//             <Link to="/patient/book" className="btn btn-primary btn-lg">
//               <span>Book Appointment Now</span>
//               <i className="bi bi-calendar-check"></i>
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="footer">
//         <div className="container">
//           <div className="row g-4">
//             <div className="col-lg-4">
//               <div className="footer-brand">
//                 <span className="brand-icon">🏥</span>
//                 <h3>MediCare<span>+</span></h3>
//               </div>
//               <p className="footer-description">
//                 MediCare+ is an enterprise-level healthcare and appointment management platform providing trusted medical services, seamless bookings, and world-class patient care.
//               </p>
//               <div className="social-links">
//                 <a href="#"><i className="bi bi-facebook"></i></a>
//                 <a href="#"><i className="bi bi-twitter-x"></i></a>
//                 <a href="#"><i className="bi bi-linkedin"></i></a>
//                 <a href="#"><i className="bi bi-instagram"></i></a>
//               </div>
//             </div>

//             <div className="col-lg-2 col-md-4">
//               <h4>Quick Links</h4>
//               <ul className="footer-links">
//                 <li><Link to="/">Home</Link></li>
//                 <li><Link to="/login">Login</Link></li>
//                 <li><Link to="/register">Register</Link></li>
//                 <li><Link to="/about">About Us</Link></li>
//               </ul>
//             </div>

//             <div className="col-lg-3 col-md-4">
//               <h4>Our Services</h4>
//               <ul className="footer-links">
//                 <li><Link to="/appointments">Online Appointment Booking</Link></li>
//                 <li><Link to="/consultation">Doctor Consultation</Link></li>
//                 <li><Link to="/health-checks">Health Checks</Link></li>
//                 <li><Link to="/emergency">Emergency Support</Link></li>
//               </ul>
//             </div>

//             <div className="col-lg-3 col-md-4">
//               <h4>Contact Us</h4>
//               <ul className="contact-info">
//                 <li>
//                   <i className="bi bi-geo-alt"></i>
//                   <span>Pune & Mumbai, India</span>
//                 </li>
//                 <li>
//                   <i className="bi bi-telephone"></i>
//                   <span>+91 7620036157</span>
//                 </li>
//                 <li>
//                   <i className="bi bi-envelope"></i>
//                   <span>support@medicareplus.com</span>
//                 </li>
//               </ul>
//             </div>
//           </div>

//           <div className="footer-bottom">
//             <div className="row">
//               <div className="col-md-6">
//                 <p>&copy; 2026 MediCare+. All rights reserved.</p>
//               </div>
//               <div className="col-md-6 text-md-end">
//                 <Link to="/privacy">Privacy Policy</Link>
//                 <span className="mx-2">|</span>
//                 <Link to="/terms">Terms of Service</Link>
//               </div>
//             </div>
//           </div>
//         </div>
//       </footer>

//       <style>{`
//         /* ================= GLOBAL STYLES ================= */
//         :root {
//           --primary: #4f46e5;
//           --secondary: #10b981;
//           --accent: #8b5cf6;
//           --dark: #0f172a;
//           --light: #f8fafc;
//         }

//         /* ================= HERO SECTION ================= */
//         .hero-section {
//           min-height: 100vh;
//           background: linear-gradient(135deg, #0a1a3f 0%, #1a2b4c 100%);
//           position: relative;
//           overflow: hidden;
//           padding: 80px 0;
//         }

//         .hero-overlay {
//           position: absolute;
//           top: 0;
//           left: 0;
//           right: 0;
//           bottom: 0;
//           background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" opacity="0.1"><path d="M10 50 Q 30 30, 50 50 T 90 50" stroke="white" fill="none" stroke-width="2"/><circle cx="30" cy="30" r="3" fill="white"/><circle cx="70" cy="70" r="3" fill="white"/></svg>') repeat;
//           background-size: 200px 200px;
//           animation: moveBackground 60s linear infinite;
//         }

//         @keyframes moveBackground {
//           from { background-position: 0 0; }
//           to { background-position: 200px 200px; }
//         }

//         .hero-particles .particle {
//           position: absolute;
//           width: 4px;
//           height: 4px;
//           background: rgba(255,255,255,0.3);
//           border-radius: 50%;
//           animation: float 10s infinite;
//         }

//         @keyframes float {
//           0%, 100% { transform: translateY(0) translateX(0); }
//           25% { transform: translateY(-20px) translateX(10px); }
//           50% { transform: translateY(-40px) translateX(-10px); }
//           75% { transform: translateY(-20px) translateX(20px); }
//         }

//         .hero-badge {
//           display: inline-block;
//           padding: 8px 20px;
//           background: rgba(255,255,255,0.1);
//           backdrop-filter: blur(10px);
//           border-radius: 40px;
//           color: white;
//           font-size: 14px;
//           margin-bottom: 30px;
//           border: 1px solid rgba(255,255,255,0.2);
//           position: relative;
//           animation: pulse 2s infinite;
//         }

//         .badge-pulse {
//           display: inline-block;
//           width: 8px;
//           height: 8px;
//           background: #4ade80;
//           border-radius: 50%;
//           margin-right: 8px;
//           animation: badgePulse 2s infinite;
//         }

//         @keyframes badgePulse {
//           0%, 100% { transform: scale(1); opacity: 1; }
//           50% { transform: scale(1.2); opacity: 0.8; }
//         }

//         .hero-title {
//           font-size: 4rem;
//           font-weight: 800;
//           color: white;
//           line-height: 1.2;
//           margin-bottom: 20px;
//           animation: slideUp 1s ease;
//         }

//         .gradient-text {
//           background: linear-gradient(135deg, #4ade80, #22c55e);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//           background-clip: text;
//         }

//         .hero-subtitle {
//           font-size: 1.2rem;
//           color: rgba(255,255,255,0.8);
//           margin-bottom: 40px;
//           line-height: 1.6;
//           animation: slideUp 1s ease 0.2s both;
//         }

//         /* Stats */
//         .stats-container {
//           display: flex;
//           gap: 40px;
//           margin-bottom: 40px;
//           animation: slideUp 1s ease 0.4s both;
//         }

//         .stat-item {
//           text-align: center;
//         }

//         .stat-number {
//           font-size: 2rem;
//           font-weight: 700;
//           color: #4ade80;
//           margin-bottom: 5px;
//         }

//         .stat-label {
//           font-size: 0.9rem;
//           color: rgba(255,255,255,0.6);
//         }

//         /* CTA Buttons */
//         .cta-container {
//           display: flex;
//           gap: 20px;
//           animation: slideUp 1s ease 0.6s both;
//         }

//         .btn-primary {
//           background: linear-gradient(135deg, #4f46e5, #7c3aed);
//           border: none;
//           padding: 15px 35px;
//           border-radius: 50px;
//           font-weight: 600;
//           display: inline-flex;
//           align-items: center;
//           gap: 10px;
//           transition: all 0.3s ease;
//           box-shadow: 0 10px 30px rgba(79, 70, 229, 0.4);
//         }

//         .btn-primary:hover {
//           transform: translateY(-3px);
//           box-shadow: 0 15px 40px rgba(79, 70, 229, 0.6);
//         }

//         .btn-outline-light {
//           border: 2px solid rgba(255,255,255,0.3);
//           color: white;
//           padding: 15px 35px;
//           border-radius: 50px;
//           font-weight: 600;
//           transition: all 0.3s ease;
//         }

//         .btn-outline-light:hover {
//           background: white;
//           color: #0a1a3f;
//           border-color: white;
//           transform: translateY(-3px);
//         }

//         /* Booking Card */
//         .booking-card {
//           background: rgba(255,255,255,0.95);
//           backdrop-filter: blur(10px);
//           border-radius: 40px;
//           padding: 40px;
//           box-shadow: 0 30px 60px rgba(0,0,0,0.3);
//           animation: slideUp 1s ease 0.8s both;
//           border: 1px solid rgba(255,255,255,0.2);
//         }

//         .card-header {
//           text-align: center;
//           margin-bottom: 30px;
//         }

//         .card-header h3 {
//           font-size: 1.8rem;
//           font-weight: 700;
//           color: #0a1a3f;
//           margin-bottom: 5px;
//         }

//         .card-header p {
//           color: #6b7280;
//         }

//         .form-group {
//           margin-bottom: 20px;
//         }

//         .form-group label {
//           display: block;
//           margin-bottom: 8px;
//           color: #374151;
//           font-weight: 500;
//         }

//         .form-group label i {
//           margin-right: 8px;
//           color: #4f46e5;
//         }

//         .form-control {
//           width: 100%;
//           padding: 15px 20px;
//           border: 2px solid #e5e7eb;
//           border-radius: 20px;
//           font-size: 1rem;
//           transition: all 0.3s ease;
//         }

//         .form-control:focus {
//           outline: none;
//           border-color: #4f46e5;
//           box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.1);
//         }

//         .btn-submit {
//           width: 100%;
//           padding: 15px;
//           background: linear-gradient(135deg, #4f46e5, #7c3aed);
//           color: white;
//           border: none;
//           border-radius: 20px;
//           font-weight: 600;
//           font-size: 1.1rem;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           gap: 10px;
//           cursor: pointer;
//           transition: all 0.3s ease;
//           margin-top: 20px;
//         }

//         .btn-submit:hover {
//           transform: translateY(-3px);
//           box-shadow: 0 10px 30px rgba(79, 70, 229, 0.4);
//         }

//         .card-footer-text {
//           text-align: center;
//           margin-top: 20px;
//           color: #6b7280;
//           font-size: 0.9rem;
//         }

//         .card-footer-text i {
//           color: #22c55e;
//           margin-right: 5px;
//         }

//         /* ================= SERVICES SECTION ================= */
//         .services-section {
//           padding: 100px 0;
//           background: white;
//         }

//         .section-header {
//           margin-bottom: 60px;
//         }

//         .section-badge {
//           display: inline-block;
//           padding: 6px 16px;
//           background: linear-gradient(135deg, #4f46e5, #7c3aed);
//           color: white;
//           border-radius: 30px;
//           font-size: 0.9rem;
//           font-weight: 600;
//           margin-bottom: 20px;
//           text-transform: uppercase;
//           letter-spacing: 1px;
//         }

//         .section-title {
//           font-size: 2.8rem;
//           font-weight: 800;
//           color: #0f172a;
//           margin-bottom: 20px;
//         }

//         .section-subtitle {
//           font-size: 1.1rem;
//           color: #64748b;
//           max-width: 600px;
//           margin: 0 auto;
//         }

//         .service-card {
//           background: white;
//           padding: 40px 30px;
//           border-radius: 40px;
//           text-align: center;
//           transition: all 0.4s ease;
//           border: 1px solid #e2e8f0;
//           position: relative;
//           overflow: hidden;
//         }

//         .service-card::before {
//           content: '';
//           position: absolute;
//           top: 0;
//           left: 0;
//           right: 0;
//           height: 5px;
//           background: var(--card-color);
//           transform: translateX(-100%);
//           transition: transform 0.4s ease;
//         }

//         .service-card:hover::before {
//           transform: translateX(0);
//         }

//         .service-card:hover {
//           transform: translateY(-15px);
//           box-shadow: 0 30px 60px rgba(0,0,0,0.1);
//         }

//         .service-icon {
//           width: 80px;
//           height: 80px;
//           border-radius: 30px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           margin: 0 auto 25px;
//           font-size: 2.5rem;
//         }

//         .service-card h3 {
//           font-size: 1.3rem;
//           font-weight: 700;
//           color: #0f172a;
//           margin-bottom: 15px;
//         }

//         .service-card p {
//           color: #64748b;
//           margin-bottom: 20px;
//           line-height: 1.6;
//         }

//         .service-link {
//           color: var(--card-color);
//           text-decoration: none;
//           font-weight: 600;
//           display: inline-flex;
//           align-items: center;
//           gap: 5px;
//         }

//         .service-link i {
//           transition: transform 0.3s ease;
//         }

//         .service-link:hover i {
//           transform: translateX(5px);
//         }

//         /* ================= SPECIALTIES SECTION ================= */
//         .specialties-section {
//           padding: 100px 0;
//           background: linear-gradient(135deg, #f8fafc, #f1f5f9);
//         }

//         .specialty-card {
//           background: white;
//           padding: 25px;
//           border-radius: 30px;
//           display: flex;
//           align-items: center;
//           gap: 20px;
//           transition: all 0.4s ease;
//           cursor: pointer;
//           border: 1px solid #e2e8f0;
//         }

//         .specialty-card:hover {
//           transform: translateX(10px);
//           box-shadow: 0 20px 40px rgba(0,0,0,0.1);
//           border-color: var(--card-color);
//         }

//         .specialty-icon {
//           width: 70px;
//           height: 70px;
//           border-radius: 20px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           font-size: 2rem;
//         }

//         .specialty-content h3 {
//           font-size: 1.2rem;
//           font-weight: 700;
//           color: #0f172a;
//           margin-bottom: 5px;
//         }

//         .specialty-content p {
//           color: #64748b;
//           font-size: 0.9rem;
//         }

//         .specialty-arrow {
//           margin-left: auto;
//           color: #64748b;
//           transition: transform 0.3s ease;
//         }

//         .specialty-card:hover .specialty-arrow {
//           transform: translateX(5px);
//           color: var(--card-color);
//         }

//         /* ================= PROCEDURE CTA ================= */
//         .procedure-cta {
//           padding: 100px 0;
//           background: white;
//         }

//         .cta-card {
//           background: linear-gradient(135deg, #4f46e5, #7c3aed);
//           border-radius: 60px;
//           padding: 60px;
//           color: white;
//         }

//         .cta-card h2 {
//           font-size: 2.5rem;
//           font-weight: 700;
//           margin-bottom: 20px;
//         }

//         .cta-card p {
//           font-size: 1.1rem;
//           opacity: 0.9;
//           margin-bottom: 30px;
//         }

//         .features-list {
//           display: flex;
//           flex-wrap: wrap;
//           gap: 20px;
//           margin-bottom: 30px;
//         }

//         .feature-item {
//           display: flex;
//           align-items: center;
//           gap: 10px;
//           background: rgba(255,255,255,0.1);
//           padding: 10px 20px;
//           border-radius: 40px;
//           backdrop-filter: blur(10px);
//         }

//         .feature-item i {
//           color: #4ade80;
//         }

//         .btn-light {
//           background: white;
//           color: #4f46e5;
//           border: none;
//           padding: 15px 40px;
//           border-radius: 50px;
//           font-weight: 600;
//           display: inline-flex;
//           align-items: center;
//           gap: 10px;
//           transition: all 0.3s ease;
//         }

//         .btn-light:hover {
//           transform: translateY(-3px);
//           box-shadow: 0 20px 40px rgba(0,0,0,0.2);
//         }

//         /* ================= TESTIMONIALS SECTION ================= */
//         .testimonials-section {
//           padding: 100px 0;
//           background: linear-gradient(135deg, #f8fafc, #f1f5f9);
//         }

//         .testimonial-card {
//           background: white;
//           padding: 40px;
//           border-radius: 40px;
//           transition: all 0.4s ease;
//         }

//         .testimonial-card:hover {
//           transform: translateY(-10px);
//           box-shadow: 0 30px 60px rgba(0,0,0,0.1);
//         }

//         .rating {
//           margin-bottom: 20px;
//         }

//         .rating i {
//           color: #fbbf24;
//           font-size: 1.2rem;
//           margin-right: 5px;
//         }

//         .content {
//           font-size: 1.1rem;
//           color: #334155;
//           line-height: 1.6;
//           margin-bottom: 30px;
//           font-style: italic;
//         }

//         .user-info {
//           display: flex;
//           align-items: center;
//           gap: 15px;
//         }

//         .user-avatar {
//           width: 60px;
//           height: 60px;
//           border-radius: 20px;
//           background: linear-gradient(135deg, #4f46e5, #7c3aed);
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           font-size: 1.8rem;
//         }

//         .user-info h4 {
//           font-size: 1.1rem;
//           font-weight: 700;
//           color: #0f172a;
//           margin-bottom: 5px;
//         }

//         .user-info p {
//           color: #64748b;
//           font-size: 0.9rem;
//         }

//         /* ================= FINAL CTA ================= */
//         .final-cta {
//           padding: 100px 0;
//           background: linear-gradient(135deg, #0a1a3f, #1a2b4c);
//           color: white;
//           text-align: center;
//         }

//         .final-cta h2 {
//           font-size: 3.5rem;
//           font-weight: 800;
//           margin-bottom: 20px;
//         }

//         .final-cta .lead {
//           font-size: 1.3rem;
//           opacity: 0.9;
//           margin-bottom: 40px;
//         }

//         /* ================= FOOTER ================= */
//         .footer {
//           background: #0f172a;
//           color: white;
//           padding: 80px 0 30px;
//         }

//         .footer-brand {
//           display: flex;
//           align-items: center;
//           gap: 10px;
//           margin-bottom: 20px;
//         }

//         .brand-icon {
//           font-size: 2rem;
//         }

//         .footer-brand h3 {
//           font-size: 1.8rem;
//           font-weight: 700;
//         }

//         .footer-brand span {
//           color: #4ade80;
//         }

//         .footer-description {
//           color: #94a3b8;
//           line-height: 1.6;
//           margin-bottom: 30px;
//         }

//         .social-links {
//           display: flex;
//           gap: 15px;
//         }

//         .social-links a {
//           width: 45px;
//           height: 45px;
//           background: rgba(255,255,255,0.1);
//           border-radius: 12px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           color: white;
//           transition: all 0.3s ease;
//         }

//         .social-links a:hover {
//           background: #4ade80;
//           transform: translateY(-5px);
//         }

//         .footer h4 {
//           font-size: 1.2rem;
//           font-weight: 600;
//           margin-bottom: 25px;
//           color: white;
//         }

//         .footer-links {
//           list-style: none;
//           padding: 0;
//         }

//         .footer-links li {
//           margin-bottom: 12px;
//         }

//         .footer-links a {
//           color: #94a3b8;
//           text-decoration: none;
//           transition: all 0.3s ease;
//         }

//         .footer-links a:hover {
//           color: #4ade80;
//           padding-left: 5px;
//         }

//         .contact-info {
//           list-style: none;
//           padding: 0;
//         }

//         .contact-info li {
//           display: flex;
//           align-items: center;
//           gap: 10px;
//           margin-bottom: 15px;
//           color: #94a3b8;
//         }

//         .contact-info i {
//           color: #4ade80;
//           font-size: 1.2rem;
//         }

//         .footer-bottom {
//           margin-top: 60px;
//           padding-top: 30px;
//           border-top: 1px solid rgba(255,255,255,0.1);
//           color: #94a3b8;
//         }

//         .footer-bottom a {
//           color: #94a3b8;
//           text-decoration: none;
//           transition: color 0.3s ease;
//         }

//         .footer-bottom a:hover {
//           color: #4ade80;
//         }

//         /* ================= ANIMATIONS ================= */
//         @keyframes slideUp {
//           from {
//             opacity: 0;
//             transform: translateY(50px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         /* ================= RESPONSIVE ================= */
//         @media (max-width: 768px) {
//           .hero-title {
//             font-size: 2.5rem;
//           }
          
//           .stats-container {
//             flex-wrap: wrap;
//             gap: 20px;
//           }
          
//           .cta-container {
//             flex-direction: column;
//           }
          
//           .booking-card {
//             margin-top: 40px;
//             padding: 30px;
//           }
          
//           .section-title {
//             font-size: 2rem;
//           }
          
//           .cta-card {
//             padding: 40px 20px;
//             border-radius: 30px;
//           }
          
//           .final-cta h2 {
//             font-size: 2.2rem;
//           }
          
//           .footer-bottom .text-md-end {
//             text-align: left !important;
//             margin-top: 15px;
//           }
//         }
//       `}</style>
//     </>
//   );
// }