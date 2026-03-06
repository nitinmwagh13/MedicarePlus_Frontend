
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/api";
import logo from "../assets/logo.png"; // optional (if you have logo)

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", { email, password });

      const token = res.data?.data?.token;
      const role = res.data?.data?.role;
      const fullName = res.data?.data?.fullName;
      const userId = res.data?.data?.userId;

      if (!token || !role || !userId) {
        alert("Invalid login response");
        return;
      }
      localStorage.setItem("token", token);
      localStorage.setItem("role", role);
      localStorage.setItem("fullName", fullName);
      localStorage.setItem("userId", userId);

      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="login-page">

      <div className="overlay"></div>

      <div className="login-container">
        <div className="login-card">

          {/* LOGO */}
          <div className="text-center mb-3">
            <img src={logo} alt="MediCare+" height="60" />
          </div>

          <h2 className="text-center mb-4">Welcome Back</h2>

          <form onSubmit={handleLogin}>

            <div className="form-group mb-3">
              <input
                type="email"
                placeholder="Email Address"
                className="form-control custom-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group mb-3">
              <input
                type="password"
                placeholder="Password"
                className="form-control custom-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button className="btn login-btn w-100">
              Login
            </button>
          </form>

          <div className="text-center mt-3">
            <small>
              Don’t have an account?{" "}
              <Link to="/register" className="register-link">
                Register
              </Link>
            </small>
          </div>
          <hr />

{/* <button
  className="btn btn-light w-100 mt-3"
  onClick={() =>
    window.location.href =
      "http://localhost:8080/oauth2/authorization/google"
  }
>
  Login with Google
</button> */}
<button
  className="btn btn-light w-100 mt-3"
  onClick={() =>
    window.location.href =
      "http://localhost:8080/oauth2/authorization/google?prompt=select_account"
  }
>
  Login with Google
</button>
        </div>
      </div>

      {/* STYLES */}
      <style>{`

        .login-page {
          position: relative;
          height: 100vh;
          // background: url("https://imagdfes.unsplash.com/photo-1582750433449-648ed127bb54") no-repeat center center/cover;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .overlay {
          position: absolute;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, rgba(0,0,0,0.7), rgba(13,110,253,0.7));
        }

        .login-container {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 420px;
          padding: 20px;
          margin-top:50px;
        }

        .login-card {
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
          box-shadow: 0 0 8px rgba(0,123,255,0.5);
        }

        .login-btn {
          background: linear-gradient(135deg, #0d6efd, #00c6ff);
          border: none;
          padding: 12px;
          font-weight: 600;
          border-radius: 8px;
          transition: 0.3s;
        }

        .login-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        }

        .register-link {
          color: #ffd700;
          font-weight: 500;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 768px) {
          .login-card {
            padding: 25px;
          }
        }

      `}</style>
    </div>
  );
}

// import { useState, useEffect } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import API from "../api/api";
// import logo from "../assets/logo.png";

// export default function Login() {
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [rememberMe, setRememberMe] = useState(false);
//   const [backgroundIndex, setBackgroundIndex] = useState(0);

//   // Array of medical-themed background images
//   const backgrounds = [
//     "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
//     "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
//     "https://images.unsplash.com/photo-1516549655169-df83a0774514?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
//     "https://images.unsplash.com/photo-1538108149393-fbbd81895907?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
//   ];

//   // Rotate background images every 10 seconds
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setBackgroundIndex((prev) => (prev + 1) % backgrounds.length);
//     }, 10000);
//     return () => clearInterval(interval);
//   }, []);

//   // Load saved email if remember me was checked
//   useEffect(() => {
//     const savedEmail = localStorage.getItem("savedEmail");
//     if (savedEmail) {
//       setEmail(savedEmail);
//       setRememberMe(true);
//     }
//   }, []);

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       const res = await API.post("/auth/login", { email, password });

//       const token = res.data?.data?.token;
//       const role = res.data?.data?.role;
//       const fullName = res.data?.data?.fullName;
//       const userId = res.data?.data?.userId;

//       if (!token || !role || !userId) {
//         alert("Invalid login response");
//         setLoading(false);
//         return;
//       }

//       // Save token and user info
//       localStorage.setItem("token", token);
//       localStorage.setItem("role", role);
//       localStorage.setItem("fullName", fullName);
//       localStorage.setItem("userId", userId);

//       // Save email if remember me is checked
//       if (rememberMe) {
//         localStorage.setItem("savedEmail", email);
//       } else {
//         localStorage.removeItem("savedEmail");
//       }

//       // Navigate with success state for navbar welcome message
//       navigate("/dashboard", { state: { loginSuccess: true } });
//     } catch (error) {
//       alert(error.response?.data?.message || "Login failed. Please check your credentials.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleGoogleLogin = () => {
//     window.location.href = "http://localhost:8080/oauth2/authorization/google?prompt=select_account";
//   };

//   return (
//     <div className="login-page">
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

//       <div className="login-container">
//         <div className="login-card" data-aos="fade-up">
          
//           {/* Logo and Brand */}
//           <div className="brand-section">
//             <div className="logo-wrapper">
//               <img src={logo} alt="MediCare+" className="logo" />
//             </div>
//             <h1 className="brand-name">MediCare<span>+</span></h1>
//             <p className="brand-tagline">Your Health, Our Priority</p>
//           </div>

          
//           <form onSubmit={handleLogin}>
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
//                   placeholder="Enter your email"
//                   className="form-control"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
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
//                   placeholder="Enter your password"
//                   className="form-control"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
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
//             </div>

//             {/* Remember Me & Forgot Password */}
//             <div className="form-options">
//               <label className="remember-me">
//                 <input
//                   type="checkbox"
//                   checked={rememberMe}
//                   onChange={(e) => setRememberMe(e.target.checked)}
//                 />
//                 <span>Remember me</span>
//               </label>
//               <Link to="/forgot-password" className="forgot-link">
//                 Forgot password?
//               </Link>
//             </div>

//             {/* Login Button */}
//             <button 
//               type="submit" 
//               className="login-btn"
//               disabled={loading}
//             >
//               {loading ? (
//                 <>
//                   <span className="spinner"></span>
//                   Logging in...
//                 </>
//               ) : (
//                 <>
//                   <span>Sign In</span>
//                   <i className="bi bi-arrow-right"></i>
//                 </>
//               )}
//             </button>
//           </form>

//           {/* Divider */}
//           <div className="divider">
//             <span>or continue with</span>
//           </div>

//           {/* Google Login */}
//           <button
//             className="google-btn"
//             onClick={handleGoogleLogin}
//           >
//             <img src="https://www.google.com/favicon.ico" alt="Google" />
//             <span>Sign in with Google</span>
//           </button>

//           {/* Register Link */}
//           <p className="register-text">
//             Don't have an account?{" "}
//             <Link to="/register" className="register-link">
//               Create account
//             </Link>
//           </p>

//           {/* Terms and Privacy */}
//           <p className="terms-text">
//             By signing in, you agree to our{" "}
//             <Link to="/terms">Terms of Service</Link> and{" "}
//             <Link to="/privacy">Privacy Policy</Link>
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
//         .login-page {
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

//         /* ================= LOGIN CONTAINER ================= */
//         .login-container {
//           position: relative;
//           z-index: 2;
//           width: 100%;
//           max-width: 480px;
//           padding: 20px;
//           margin: 20px;
//         }

//         /* ================= LOGIN CARD ================= */
//         .login-card {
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

//         /* ================= FORM OPTIONS ================= */
//         .form-options {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           margin-bottom: 25px;
//         }

//         .remember-me {
//           display: flex;
//           align-items: center;
//           gap: 8px;
//           color: rgba(255, 255, 255, 0.8);
//           cursor: pointer;
//         }

//         .remember-me input[type="checkbox"] {
//           width: 18px;
//           height: 18px;
//           accent-color: #4ade80;
//           border-radius: 5px;
//         }

//         .forgot-link {
//           color: #4ade80;
//           text-decoration: none;
//           font-size: 0.9rem;
//           transition: all 0.3s ease;
//         }

//         .forgot-link:hover {
//           color: #22c55e;
//           text-decoration: underline;
//         }

//         /* ================= LOGIN BUTTON ================= */
//         .login-btn {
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

//         .login-btn::before {
//           content: '';
//           position: absolute;
//           top: 0;
//           left: -100%;
//           width: 100%;
//           height: 100%;
//           background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
//           transition: left 0.5s ease;
//         }

//         .login-btn:hover::before {
//           left: 100%;
//         }

//         .login-btn:hover {
//           transform: translateY(-3px);
//           box-shadow: 0 20px 40px rgba(79, 70, 229, 0.4);
//         }

//         .login-btn:disabled {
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

//         /* ================= REGISTER TEXT ================= */
//         .register-text {
//           text-align: center;
//           color: rgba(255, 255, 255, 0.7);
//           margin-bottom: 15px;
//         }

//         .register-link {
//           color: #4ade80;
//           text-decoration: none;
//           font-weight: 600;
//           transition: all 0.3s ease;
//         }

//         .register-link:hover {
//           color: #22c55e;
//           text-decoration: underline;
//         }

//         /* ================= TERMS TEXT ================= */
//         .terms-text {
//           text-align: center;
//           color: rgba(255, 255, 255, 0.5);
//           font-size: 0.8rem;
//           line-height: 1.5;
//         }

//         .terms-text a {
//           color: rgba(255, 255, 255, 0.7);
//           text-decoration: none;
//           transition: color 0.3s ease;
//         }

//         .terms-text a:hover {
//           color: #4ade80;
//           text-decoration: underline;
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
//           .login-card {
//             padding: 35px 25px;
//           }

//           .brand-name {
//             font-size: 1.8rem;
//           }

//           .welcome-title {
//             font-size: 1.6rem;
//           }

//           .form-options {
//             flex-direction: column;
//             gap: 15px;
//             align-items: flex-start;
//           }

//           .background-indicators {
//             bottom: 15px;
//           }
//         }

//         @media (max-width: 480px) {
//           .login-container {
//             padding: 10px;
//             margin: 10px;
//           }

//           .login-card {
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

//           .login-btn {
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
//         .form-options { animation: fadeIn 0.5s ease 0.3s forwards; opacity: 0; }
//         .login-btn { animation: fadeIn 0.5s ease 0.4s forwards; opacity: 0; }
//         .divider { animation: fadeIn 0.5s ease 0.5s forwards; opacity: 0; }
//         .google-btn { animation: fadeIn 0.5s ease 0.6s forwards; opacity: 0; }
//         .register-text { animation: fadeIn 0.5s ease 0.7s forwards; opacity: 0; }
//         .terms-text { animation: fadeIn 0.5s ease 0.8s forwards; opacity: 0; }
//       `}</style>
//     </div>
//   );
// }