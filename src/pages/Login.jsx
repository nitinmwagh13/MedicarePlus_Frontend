// import { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import API from "../api/api";

// export default function Login() {

//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleLogin = async (e) => {
//     e.preventDefault();

//     try {

//       const res = await API.post("/auth/login", { email, password });

//       const token = res.data?.data?.token;
//       const role = res.data?.data?.role;
//       const fullName = res.data?.data?.fullName;
//       const userId = res.data?.data?.userId;   // 🔥 VERY IMPORTANT

//       if (!token || !role || !userId) {
//         alert("Invalid login response");
//         return;
//       }

//       // STORE ALL REQUIRED VALUES
//       localStorage.setItem("token", token);
//       localStorage.setItem("role", role);
//       localStorage.setItem("fullName", fullName);
//       localStorage.setItem("userId", userId);  // 🔥 FIX

//       navigate("/dashboard");

//     } catch (error) {
//       alert(error.response?.data?.message || "Login failed");
//     }
//   };

//   return (
//     <div className="container mt-5" style={{ maxWidth: "400px" }}>
//       <div className="card p-4 shadow">
//         <h3 className="mb-3 text-center">Login</h3>

//         <form onSubmit={handleLogin}>

//           <input
//             type="email"
//             placeholder="Email"
//             className="form-control mb-3"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//           />

//           <input
//             type="password"
//             placeholder="Password"
//             className="form-control mb-3"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//           />

//           <button className="btn btn-primary w-100">
//             Login
//           </button>

//         </form>

//         <div className="text-center mt-3">
//           <small>
//             Don’t have an account?{" "}
//             <Link to="/register">Register</Link>
//           </small>
//         </div>
//       </div>
//     </div>
//   );
// }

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