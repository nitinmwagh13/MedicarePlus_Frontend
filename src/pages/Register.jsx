
import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import API from "../api/api";
import logo from "../assets/logo.png";
export default function Register() {
  const navigate = useNavigate();
  const location = useLocation();

  const prefilledEmail = location.state?.email || "";

  const [form, setForm] = useState({
    fullName: "",
    email: prefilledEmail,
    password: "",
    phone: "",
    role: "PATIENT",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await API.post("/auth/register", form);
      alert("Registration successful! Please login.");
      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="register-page">

      <div className="overlay"></div>

      <div className="register-container">
        <div className="register-card">

          {/* LOGO */}
          <div className="text-center mb-3">
            <img src={logo} alt="MediCare+" height="60" />
          </div>

          <h2 className="text-center mb-4">Create Account</h2>

          <form onSubmit={handleRegister}>

            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              className="form-control custom-input mb-3"
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              className="form-control custom-input mb-3"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              className="form-control custom-input mb-3"
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              className="form-control custom-input mb-3"
              onChange={handleChange}
              required
            />

            <select
              name="role"
              className="form-control custom-input mb-3"
              onChange={handleChange}
            >
              <option value="PATIENT">Patient</option>
              <option value="DOCTOR">Doctor</option>
              {/* <option value="ADMIN">Admin</option>
              <option value="SUPER_ADMIN">Super Admin</option> */}
            </select>

            <button className="btn register-btn w-100">
              Register
            </button>

          </form>

          <div className="text-center mt-3">
            <small>
              Already have an account?{" "}
              <Link to="/login" className="login-link">
                Login
              </Link>
            </small>
          </div>

        </div>
      </div>

      {/* STYLES */}
      <style>{`

        .register-page {
          position: relative;
          height: 100vh;
          // background: url("https://imadsges.unsplash.com/photo-1579684385127-1ef15d508118") no-repeat center center/cover;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .overlay {
          position: absolute;
          width: 100%;
          height: 1000px;
          background: linear-gradient(135deg, rgba(0,0,0,0.7), rgba(0,150,136,0.7));
        }

        .register-container {
          position: relative;
          z-index: 2;
          width: 100%;
          height:auto;
          max-width: 450px;
          padding: 5px;
          margin-top:230px;
        }

        .register-card {
          background: rgba(255,255,255,0.15);
          backdrop-filter: blur(15px);
          border-radius: 15px;
          padding: 40px;
          box-shadow: 0 8px 30px rgba(0,0,0,0.3);
          animation: fadeIn 0.8s ease-in-out;
          color: white;
        }

        .custom-input {
          border-radius: 8px;
          padding: 12px;
          border: none;
        }

        .custom-input:focus {
          box-shadow: 0 0 8px rgba(0,255,255,0.6);
        }

        .register-btn {
          background: linear-gradient(135deg, #00c6ff, #0072ff);
          border: none;
          padding: 12px;
          font-weight: 600;
          border-radius: 8px;
          transition: 0.3s;
        }

        .register-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        }

        .login-link {
          color: #ffd700;
          font-weight: 500;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 768px) {
          .register-card {
            padding: 25px;
          }
        }

      `}</style>

    </div>
  );
}
// import { useState, useEffect } from "react";
// import { useNavigate, useLocation, Link } from "react-router-dom";
// import API from "../api/api";
// import logo from "../assets/logo.png";

// export default function Register() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const prefilledEmail = location.state?.email || "";

//   const [form, setForm] = useState({
//     fullName: "",
//     email: prefilledEmail,
//     password: "",
//     phone: "",
//     role: "PATIENT",
//   });

//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [passwordStrength, setPasswordStrength] = useState(0);
//   const [acceptTerms, setAcceptTerms] = useState(false);
//   const [backgroundIndex, setBackgroundIndex] = useState(0);

//   // Array of medical-themed background images
//   const backgrounds = [
//     "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
//     "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
//     "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
//     "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
//   ];

//   // Rotate background images every 10 seconds
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setBackgroundIndex((prev) => (prev + 1) % backgrounds.length);
//     }, 10000);
//     return () => clearInterval(interval);
//   }, []);

//   // Password strength checker
//   const checkPasswordStrength = (password) => {
//     let strength = 0;
//     if (password.length >= 8) strength += 25;
//     if (password.match(/[a-z]+/)) strength += 25;
//     if (password.match(/[A-Z]+/)) strength += 25;
//     if (password.match(/[0-9]+/)) strength += 25;
//     if (password.match(/[$@#&!]+/)) strength += 25;
//     return Math.min(strength, 100);
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm({ ...form, [name]: value });
    
//     if (name === "password") {
//       setPasswordStrength(checkPasswordStrength(value));
//     }
//   };

//   const getPasswordStrengthColor = () => {
//     if (passwordStrength < 50) return "#ef4444";
//     if (passwordStrength < 75) return "#f59e0b";
//     return "#22c55e";
//   };

//   const getPasswordStrengthText = () => {
//     if (passwordStrength < 50) return "Weak";
//     if (passwordStrength < 75) return "Medium";
//     return "Strong";
//   };

//   const handleRegister = async (e) => {
//     e.preventDefault();
    
//     if (!acceptTerms) {
//       alert("Please accept the Terms and Conditions");
//       return;
//     }

//     setLoading(true);

//     try {
//       await API.post("/auth/register", form);
//       alert("Registration successful! Please login.");
//       navigate("/login", { state: { email: form.email } });
//     } catch (error) {
//       alert(error.response?.data?.message || "Registration failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleGoogleSignUp = () => {
//     window.location.href = "http://localhost:8080/oauth2/authorization/google?prompt=select_account";
//   };

//   return (
//     <div className="register-page">
//       {/* Background Image with Overlay */}
//       <div 
//         className="background-slider"
//         style={{ backgroundImage: `url(${backgrounds[backgroundIndex]})` }}
//       >
//         <div className="overlay"></div>
//       </div>

//       {/* Animated Particles */}
//       <div className="particles">
//         {[...Array(20)].map((_, i) => (
//           <div key={i} className="particle" style={{
//             left: `${Math.random() * 100}%`,
//             top: `${Math.random() * 100}%`,
//             animationDelay: `${Math.random() * 10}s`,
//             animationDuration: `${10 + Math.random() * 20}s`
//           }}></div>
//         ))}
//       </div>

//       <div className="register-container">
//         <div className="register-card" data-aos="fade-up">
          
//           {/* Logo and Brand */}
//           <div className="brand-section">
//             <div className="logo-wrapper">
//               <img src={logo} alt="MediCare+" className="logo" />
//             </div>
//             <h1 className="brand-name">MediCare<span>+</span></h1>
//             <p className="brand-tagline">Join Our Healthcare Community</p>
//           </div>

//           <h2 className="welcome-title">Create Account</h2>
//           <p className="welcome-subtitle">Fill in your details to get started</p>

//           <form onSubmit={handleRegister}>
//             {/* Full Name Field */}
//             <div className="form-group">
//               <label htmlFor="fullName">
//                 <i className="bi bi-person"></i>
//                 Full Name
//               </label>
//               <div className="input-wrapper">
//                 <input
//                   type="text"
//                   id="fullName"
//                   name="fullName"
//                   placeholder="Enter your full name"
//                   className="form-control"
//                   value={form.fullName}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>
//             </div>

//             {/* Email Field */}
//             <div className="form-group">
//               <label htmlFor="email">
//                 <i className="bi bi-envelope"></i>
//                 Email Address
//               </label>
//               <div className="input-wrapper">
//                 <input
//                   type="email"
//                   id="email"
//                   name="email"
//                   placeholder="Enter your email"
//                   className="form-control"
//                   value={form.email}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>
//             </div>

//             {/* Password Field */}
//             <div className="form-group">
//               <label htmlFor="password">
//                 <i className="bi bi-lock"></i>
//                 Password
//               </label>
//               <div className="input-wrapper password-wrapper">
//                 <input
//                   type={showPassword ? "text" : "password"}
//                   id="password"
//                   name="password"
//                   placeholder="Create a password"
//                   className="form-control"
//                   value={form.password}
//                   onChange={handleChange}
//                   required
//                 />
//                 <button
//                   type="button"
//                   className="password-toggle"
//                   onClick={() => setShowPassword(!showPassword)}
//                 >
//                   <i className={`bi bi-${showPassword ? 'eye-slash' : 'eye'}`}></i>
//                 </button>
//               </div>
              
//               {/* Password Strength Meter */}
//               {form.password && (
//                 <div className="password-strength">
//                   <div className="strength-bar">
//                     <div 
//                       className="strength-fill"
//                       style={{ 
//                         width: `${passwordStrength}%`,
//                         backgroundColor: getPasswordStrengthColor()
//                       }}
//                     ></div>
//                   </div>
//                   <span className="strength-text" style={{ color: getPasswordStrengthColor() }}>
//                     {getPasswordStrengthText()}
//                   </span>
//                 </div>
//               )}
//             </div>

//             {/* Phone Field */}
//             <div className="form-group">
//               <label htmlFor="phone">
//                 <i className="bi bi-telephone"></i>
//                 Phone Number
//               </label>
//               <div className="input-wrapper">
//                 <input
//                   type="tel"
//                   id="phone"
//                   name="phone"
//                   placeholder="Enter your phone number"
//                   className="form-control"
//                   value={form.phone}
//                   onChange={(e) => {
//                     const value = e.target.value.replace(/[^0-9]/g, '');
//                     handleChange({ target: { name: 'phone', value } });
//                   }}
//                   maxLength="10"
//                   required
//                 />
//               </div>
//             </div>

//             {/* Role Selection */}
//             <div className="form-group">
//               <label htmlFor="role">
//                 <i className="bi bi-person-badge"></i>
//                 Register as
//               </label>
//               <div className="role-selector">
//                 <button
//                   type="button"
//                   className={`role-btn ${form.role === "PATIENT" ? 'active' : ''}`}
//                   onClick={() => setForm({ ...form, role: "PATIENT" })}
//                 >
//                   <i className="bi bi-person"></i>
//                   <span>Patient</span>
//                 </button>
//                 <button
//                   type="button"
//                   className={`role-btn ${form.role === "DOCTOR" ? 'active' : ''}`}
//                   onClick={() => setForm({ ...form, role: "DOCTOR" })}
//                 >
//                   <i className="bi bi-person-badge"></i>
//                   <span>Doctor</span>
//                 </button>
//               </div>
//             </div>

//             {/* Terms and Conditions */}
//             <div className="terms-group">
//               <label className="terms-checkbox">
//                 <input
//                   type="checkbox"
//                   checked={acceptTerms}
//                   onChange={(e) => setAcceptTerms(e.target.checked)}
//                 />
//                 <span>
//                   I agree to the{" "}
//                   <Link to="/terms" className="terms-link">Terms of Service</Link>{" "}
//                   and{" "}
//                   <Link to="/privacy" className="terms-link">Privacy Policy</Link>
//                 </span>
//               </label>
//             </div>

//             {/* Register Button */}
//             <button 
//               type="submit" 
//               className="register-btn"
//               disabled={loading || !acceptTerms}
//             >
//               {loading ? (
//                 <>
//                   <span className="spinner"></span>
//                   Creating Account...
//                 </>
//               ) : (
//                 <>
//                   <span>Create Account</span>
//                   <i className="bi bi-arrow-right"></i>
//                 </>
//               )}
//             </button>
//           </form>

//           {/* Divider */}
//           <div className="divider">
//             <span>or sign up with</span>
//           </div>

//           {/* Google Sign Up */}
//           <button
//             className="google-btn"
//             onClick={handleGoogleSignUp}
//           >
//             <img src="https://www.google.com/favicon.ico" alt="Google" />
//             <span>Sign up with Google</span>
//           </button>

//           {/* Login Link */}
//           <p className="login-text">
//             Already have an account?{" "}
//             <Link to="/login" className="login-link">
//               Sign in
//             </Link>
//           </p>

//           {/* Terms Note */}
//           <p className="terms-note">
//             By creating an account, you agree to receive medical updates and notifications.
//           </p>
//         </div>

//         {/* Background Indicators */}
//         <div className="background-indicators">
//           {backgrounds.map((_, index) => (
//             <button
//               key={index}
//               className={`indicator ${index === backgroundIndex ? 'active' : ''}`}
//               onClick={() => setBackgroundIndex(index)}
//             ></button>
//           ))}
//         </div>
//       </div>

//       <style>{`
//         .register-page {
//           min-height: 100vh;
//           position: relative;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           overflow: hidden;
//           font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
//         }

//         /* ================= BACKGROUND SLIDER ================= */
//         .background-slider {
//           position: absolute;
//           top: 0;
//           left: 0;
//           width: 100%;
//           height: 100%;
//           background-size: cover;
//           background-position: center;
//           transition: background-image 2s ease-in-out;
//           animation: zoomEffect 20s infinite alternate;
//         }

//         @keyframes zoomEffect {
//           0% { transform: scale(1); }
//           100% { transform: scale(1.1); }
//         }

//         .overlay {
//           position: absolute;
//           top: 0;
//           left: 0;
//           width: 100%;
//           height: 100%;
//           background: linear-gradient(135deg, rgba(10, 26, 63, 0.9), rgba(79, 70, 229, 0.8));
//           backdrop-filter: blur(5px);
//         }

//         /* ================= PARTICLES ================= */
//         .particles {
//           position: absolute;
//           top: 0;
//           left: 0;
//           width: 100%;
//           height: 100%;
//           overflow: hidden;
//           z-index: 1;
//         }

//         .particle {
//           position: absolute;
//           width: 4px;
//           height: 4px;
//           background: rgba(255, 255, 255, 0.5);
//           border-radius: 50%;
//           animation: float 15s infinite linear;
//         }

//         @keyframes float {
//           0% {
//             transform: translateY(0) translateX(0);
//             opacity: 0;
//           }
//           10% {
//             opacity: 1;
//           }
//           90% {
//             opacity: 1;
//           }
//           100% {
//             transform: translateY(-100vh) translateX(100px);
//             opacity: 0;
//           }
//         }

//         /* ================= REGISTER CONTAINER ================= */
//         .register-container {
//           position: relative;
//           z-index: 2;
//           width: 100%;
//           max-width: 520px;
//           padding: 20px;
//           margin: 20px;
//         }

//         /* ================= REGISTER CARD ================= */
//         .register-card {
//           background: rgba(255, 255, 255, 0.1);
//           backdrop-filter: blur(20px);
//           border-radius: 40px;
//           padding: 50px 40px;
//           box-shadow: 0 30px 60px rgba(0, 0, 0, 0.3),
//                       0 0 0 1px rgba(255, 255, 255, 0.1);
//           animation: slideUp 0.8s ease;
//           border: 1px solid rgba(255, 255, 255, 0.2);
//         }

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

//         /* ================= BRAND SECTION ================= */
//         .brand-section {
//           text-align: center;
//           margin-bottom: 30px;
//         }

//         .logo-wrapper {
//           display: inline-block;
//           padding: 15px;
//           background: rgba(255, 255, 255, 0.1);
//           border-radius: 30px;
//           margin-bottom: 15px;
//           animation: pulse 2s infinite;
//         }

//         @keyframes pulse {
//           0%, 100% { transform: scale(1); }
//           50% { transform: scale(1.05); }
//         }

//         .logo {
//           height: 60px;
//           width: auto;
//           filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2));
//         }

//         .brand-name {
//           font-size: 2.2rem;
//           font-weight: 800;
//           color: white;
//           margin: 10px 0 5px;
//           letter-spacing: -0.5px;
//         }

//         .brand-name span {
//           background: linear-gradient(135deg, #4ade80, #22c55e);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//         }

//         .brand-tagline {
//           color: rgba(255, 255, 255, 0.7);
//           font-size: 0.95rem;
//         }

//         /* ================= WELCOME TEXT ================= */
//         .welcome-title {
//           font-size: 2rem;
//           font-weight: 700;
//           color: white;
//           margin-bottom: 10px;
//           text-align: center;
//         }

//         .welcome-subtitle {
//           color: rgba(255, 255, 255, 0.7);
//           text-align: center;
//           margin-bottom: 30px;
//           font-size: 0.95rem;
//         }

//         /* ================= FORM GROUPS ================= */
//         .form-group {
//           margin-bottom: 20px;
//         }

//         .form-group label {
//           display: block;
//           margin-bottom: 8px;
//           color: white;
//           font-weight: 500;
//           font-size: 0.95rem;
//         }

//         .form-group label i {
//           margin-right: 8px;
//           color: #4ade80;
//         }

//         .input-wrapper {
//           position: relative;
//         }

//         .form-control {
//           width: 100%;
//           padding: 15px 20px;
//           background: rgba(255, 255, 255, 0.1);
//           border: 2px solid rgba(255, 255, 255, 0.2);
//           border-radius: 20px;
//           color: white;
//           font-size: 1rem;
//           transition: all 0.3s ease;
//         }

//         .form-control::placeholder {
//           color: rgba(255, 255, 255, 0.5);
//         }

//         .form-control:focus {
//           outline: none;
//           border-color: #4ade80;
//           background: rgba(255, 255, 255, 0.15);
//           box-shadow: 0 0 0 4px rgba(74, 222, 128, 0.1);
//         }

//         .password-wrapper {
//           position: relative;
//         }

//         .password-toggle {
//           position: absolute;
//           right: 15px;
//           top: 50%;
//           transform: translateY(-50%);
//           background: none;
//           border: none;
//           color: rgba(255, 255, 255, 0.7);
//           cursor: pointer;
//           padding: 5px;
//           transition: color 0.3s ease;
//         }

//         .password-toggle:hover {
//           color: #4ade80;
//         }

//         /* ================= PASSWORD STRENGTH ================= */
//         .password-strength {
//           margin-top: 10px;
//           display: flex;
//           align-items: center;
//           gap: 10px;
//         }

//         .strength-bar {
//           flex: 1;
//           height: 6px;
//           background: rgba(255, 255, 255, 0.2);
//           border-radius: 3px;
//           overflow: hidden;
//         }

//         .strength-fill {
//           height: 100%;
//           transition: width 0.3s ease, background-color 0.3s ease;
//         }

//         .strength-text {
//           font-size: 0.8rem;
//           font-weight: 600;
//           min-width: 50px;
//         }

//         /* ================= ROLE SELECTOR ================= */
//         .role-selector {
//           display: flex;
//           gap: 15px;
//         }

//         .role-btn {
//           flex: 1;
//           padding: 15px;
//           background: rgba(255, 255, 255, 0.1);
//           border: 2px solid rgba(255, 255, 255, 0.2);
//           border-radius: 20px;
//           color: rgba(255, 255, 255, 0.7);
//           font-weight: 500;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           gap: 8px;
//           cursor: pointer;
//           transition: all 0.3s ease;
//         }

//         .role-btn:hover {
//           background: rgba(255, 255, 255, 0.15);
//           border-color: #4ade80;
//         }

//         .role-btn.active {
//           background: linear-gradient(135deg, #4f46e5, #7c3aed);
//           border-color: #4ade80;
//           color: white;
//           box-shadow: 0 10px 20px rgba(79, 70, 229, 0.3);
//         }

//         .role-btn i {
//           font-size: 1.2rem;
//         }

//         /* ================= TERMS GROUP ================= */
//         .terms-group {
//           margin-bottom: 25px;
//         }

//         .terms-checkbox {
//           display: flex;
//           align-items: center;
//           gap: 10px;
//           color: rgba(255, 255, 255, 0.8);
//           cursor: pointer;
//         }

//         .terms-checkbox input[type="checkbox"] {
//           width: 18px;
//           height: 18px;
//           accent-color: #4ade80;
//           border-radius: 5px;
//         }

//         .terms-link {
//           color: #4ade80;
//           text-decoration: none;
//           transition: color 0.3s ease;
//         }

//         .terms-link:hover {
//           color: #22c55e;
//           text-decoration: underline;
//         }

//         /* ================= REGISTER BUTTON ================= */
//         .register-btn {
//           width: 100%;
//           padding: 16px;
//           background: linear-gradient(135deg, #4f46e5, #7c3aed);
//           border: none;
//           border-radius: 20px;
//           color: white;
//           font-weight: 600;
//           font-size: 1.1rem;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           gap: 10px;
//           cursor: pointer;
//           transition: all 0.3s ease;
//           position: relative;
//           overflow: hidden;
//         }

//         .register-btn::before {
//           content: '';
//           position: absolute;
//           top: 0;
//           left: -100%;
//           width: 100%;
//           height: 100%;
//           background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
//           transition: left 0.5s ease;
//         }

//         .register-btn:hover::before {
//           left: 100%;
//         }

//         .register-btn:hover {
//           transform: translateY(-3px);
//           box-shadow: 0 20px 40px rgba(79, 70, 229, 0.4);
//         }

//         .register-btn:disabled {
//           opacity: 0.7;
//           cursor: not-allowed;
//         }

//         .spinner {
//           width: 20px;
//           height: 20px;
//           border: 3px solid rgba(255, 255, 255, 0.3);
//           border-top-color: white;
//           border-radius: 50%;
//           animation: spin 1s linear infinite;
//         }

//         @keyframes spin {
//           to { transform: rotate(360deg); }
//         }

//         /* ================= DIVIDER ================= */
//         .divider {
//           position: relative;
//           text-align: center;
//           margin: 30px 0;
//         }

//         .divider::before,
//         .divider::after {
//           content: '';
//           position: absolute;
//           top: 50%;
//           width: calc(50% - 70px);
//           height: 1px;
//           background: rgba(255, 255, 255, 0.2);
//         }

//         .divider::before {
//           left: 0;
//         }

//         .divider::after {
//           right: 0;
//         }

//         .divider span {
//           background: transparent;
//           padding: 0 15px;
//           color: rgba(255, 255, 255, 0.7);
//           font-size: 0.9rem;
//         }

//         /* ================= GOOGLE BUTTON ================= */
//         .google-btn {
//           width: 100%;
//           padding: 14px;
//           background: rgba(255, 255, 255, 0.1);
//           border: 2px solid rgba(255, 255, 255, 0.2);
//           border-radius: 20px;
//           color: white;
//           font-weight: 500;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           gap: 12px;
//           cursor: pointer;
//           transition: all 0.3s ease;
//           margin-bottom: 20px;
//         }

//         .google-btn:hover {
//           background: rgba(255, 255, 255, 0.2);
//           transform: translateY(-2px);
//           border-color: #4ade80;
//         }

//         .google-btn img {
//           width: 20px;
//           height: 20px;
//           border-radius: 50%;
//         }

//         /* ================= LOGIN TEXT ================= */
//         .login-text {
//           text-align: center;
//           color: rgba(255, 255, 255, 0.7);
//           margin-bottom: 15px;
//         }

//         .login-link {
//           color: #4ade80;
//           text-decoration: none;
//           font-weight: 600;
//           transition: all 0.3s ease;
//         }

//         .login-link:hover {
//           color: #22c55e;
//           text-decoration: underline;
//         }

//         /* ================= TERMS NOTE ================= */
//         .terms-note {
//           text-align: center;
//           color: rgba(255, 255, 255, 0.5);
//           font-size: 0.8rem;
//           line-height: 1.5;
//         }

//         /* ================= BACKGROUND INDICATORS ================= */
//         .background-indicators {
//           position: absolute;
//           bottom: 30px;
//           left: 50%;
//           transform: translateX(-50%);
//           display: flex;
//           gap: 12px;
//           z-index: 3;
//         }

//         .indicator {
//           width: 12px;
//           height: 12px;
//           border-radius: 50%;
//           background: rgba(255, 255, 255, 0.3);
//           border: none;
//           cursor: pointer;
//           transition: all 0.3s ease;
//           padding: 0;
//         }

//         .indicator:hover {
//           background: rgba(255, 255, 255, 0.6);
//           transform: scale(1.2);
//         }

//         .indicator.active {
//           background: #4ade80;
//           transform: scale(1.2);
//           box-shadow: 0 0 20px #4ade80;
//         }

//         /* ================= RESPONSIVE DESIGN ================= */
//         @media (max-width: 768px) {
//           .register-card {
//             padding: 35px 25px;
//           }

//           .brand-name {
//             font-size: 1.8rem;
//           }

//           .welcome-title {
//             font-size: 1.6rem;
//           }

//           .role-selector {
//             flex-direction: column;
//           }

//           .background-indicators {
//             bottom: 15px;
//           }
//         }

//         @media (max-width: 480px) {
//           .register-container {
//             padding: 10px;
//             margin: 10px;
//           }

//           .register-card {
//             padding: 25px 20px;
//           }

//           .logo-wrapper {
//             padding: 10px;
//           }

//           .logo {
//             height: 45px;
//           }

//           .brand-name {
//             font-size: 1.5rem;
//           }

//           .form-control {
//             padding: 12px 15px;
//           }

//           .register-btn {
//             padding: 14px;
//           }
//         }

//         /* ================= ANIMATIONS ================= */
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

//         /* Form field animations */
//         .form-group {
//           animation: fadeIn 0.5s ease forwards;
//           opacity: 0;
//         }

//         .form-group:nth-child(1) { animation-delay: 0.1s; }
//         .form-group:nth-child(2) { animation-delay: 0.2s; }
//         .form-group:nth-child(3) { animation-delay: 0.3s; }
//         .form-group:nth-child(4) { animation-delay: 0.4s; }
//         .form-group:nth-child(5) { animation-delay: 0.5s; }
//         .terms-group { animation: fadeIn 0.5s ease 0.6s forwards; opacity: 0; }
//         .register-btn { animation: fadeIn 0.5s ease 0.7s forwards; opacity: 0; }
//         .divider { animation: fadeIn 0.5s ease 0.8s forwards; opacity: 0; }
//         .google-btn { animation: fadeIn 0.5s ease 0.9s forwards; opacity: 0; }
//         .login-text { animation: fadeIn 0.5s ease 1s forwards; opacity: 0; }
//         .terms-note { animation: fadeIn 0.5s ease 1.1s forwards; opacity: 0; }
//       `}</style>
//     </div>
//   );
// }