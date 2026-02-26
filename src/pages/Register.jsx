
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