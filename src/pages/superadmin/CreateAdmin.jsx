
// import { useState } from "react";
// import API from "../../api/api";
// import DashboardLayout from "../../layout/DashboardLayout";

// export default function CreateAdmin() {

//   const role = localStorage.getItem("role");

//   const [form, setForm] = useState({
//     fullName: "",
//     email: "",
//     password: "",
//     phone: ""
//   });

//   const [loading, setLoading] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);
//   const [message, setMessage] = useState(null);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       setLoading(true);
//       setMessage(null);

//       await API.post("/super-admin/create-admin", form);

//       setMessage({ type: "success", text: "Admin Created Successfully!" });

//       // Reset form
//       setForm({
//         fullName: "",
//         email: "",
//         password: "",
//         phone: ""
//       });

//     } catch (err) {
//       setMessage({
//         type: "danger",
//         text: err.response?.data?.message || "Failed to create admin"
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <DashboardLayout role={role}>
//       <div className="container-fluid px-4">

//         <div className="row justify-content-center">
//           <div className="col-lg-6 col-md-8 col-12">

//             <div className="card shadow-sm border-0 p-4">

//               <h4 className="fw-bold mb-4 text-center">
//                 ➕ Create New Admin
//               </h4>

//               {message && (
//                 <div className={`alert alert-${message.type}`}>
//                   {message.text}
//                 </div>
//               )}

//               <form onSubmit={handleSubmit}>

//                 {/* Full Name */}
//                 <div className="mb-3">
//                   <label className="form-label">Full Name</label>
//                   <input
//                     type="text"
//                     className="form-control"
//                     name="fullName"
//                     value={form.fullName}
//                     onChange={handleChange}
//                     required
//                   />
//                 </div>

//                 {/* Email */}
//                 <div className="mb-3">
//                   <label className="form-label">Email Address</label>
//                   <input
//                     type="email"
//                     className="form-control"
//                     name="email"
//                     value={form.email}
//                     onChange={handleChange}
//                     required
//                   />
//                 </div>

//                 {/* Password */}
//                 <div className="mb-3">
//                   <label className="form-label">Password</label>
//                   <div className="input-group">
//                     <input
//                       type={showPassword ? "text" : "password"}
//                       className="form-control"
//                       name="password"
//                       value={form.password}
//                       onChange={handleChange}
//                       required
//                     />
//                     <button
//                       type="button"
//                       className="btn btn-outline-secondary"
//                       onClick={() => setShowPassword(!showPassword)}
//                     >
//                       {showPassword ? "Hide" : "Show"}
//                     </button>
//                   </div>
//                 </div>

//                 {/* Phone */}
//                 <div className="mb-4">
//                   <label className="form-label">Phone Number</label>
//                   <input
//                     type="text"
//                     className="form-control"
//                     name="phone"
//                     value={form.phone}
//                     onChange={handleChange}
//                     required
//                   />
//                 </div>

//                 {/* Submit Button */}
//                 <div className="d-grid">
//                   <button
//                     className="btn btn-primary"
//                     disabled={loading}
//                   >
//                     {loading ? "Creating..." : "Create Admin"}
//                   </button>
//                 </div>

//               </form>

//             </div>

//           </div>
//         </div>

//       </div>
//     </DashboardLayout>
//   );
// }
import { useState } from "react";
import API from "../../api/api";
import DashboardLayout from "../../layout/DashboardLayout";

export default function CreateAdmin() {
  const role = localStorage.getItem("role");
  
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    phone: "",
    confirmPassword: ""
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState(null);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [touched, setTouched] = useState({});

  // Password strength checker
  const checkPasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 8) strength += 25;
    if (password.match(/[a-z]+/)) strength += 25;
    if (password.match(/[A-Z]+/)) strength += 25;
    if (password.match(/[0-9]+/)) strength += 25;
    if (password.match(/[$@#&!]+/)) strength += 25;
    return Math.min(strength, 100);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    
    if (name === "password") {
      setPasswordStrength(checkPasswordStrength(value));
    }
  };

  const handleBlur = (field) => {
    setTouched({ ...touched, [field]: true });
  };

  // Validation functions
  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validatePhone = (phone) => {
    return /^[0-9]{10}$/.test(phone);
  };

  const validatePassword = (password) => {
    return password.length >= 8;
  };

  const getPasswordStrengthColor = () => {
    if (passwordStrength < 50) return "danger";
    if (passwordStrength < 75) return "warning";
    return "success";
  };

  const getPasswordStrengthText = () => {
    if (passwordStrength < 50) return "Weak";
    if (passwordStrength < 75) return "Medium";
    return "Strong";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate all fields
    if (!validateEmail(form.email)) {
      setMessage({ type: "danger", text: "Please enter a valid email address" });
      return;
    }

    if (!validatePhone(form.phone)) {
      setMessage({ type: "danger", text: "Phone number must be 10 digits" });
      return;
    }

    if (!validatePassword(form.password)) {
      setMessage({ type: "danger", text: "Password must be at least 8 characters" });
      return;
    }

    if (form.password !== form.confirmPassword) {
      setMessage({ type: "danger", text: "Passwords do not match" });
      return;
    }

    try {
      setLoading(true);
      setMessage(null);

      await API.post("/super-admin/create-admin", {
        fullName: form.fullName,
        email: form.email,
        password: form.password,
        phone: form.phone
      });

      setMessage({ 
        type: "success", 
        text: "✅ Admin created successfully! New admin can now login." 
      });

      // Reset form
      setForm({
        fullName: "",
        email: "",
        password: "",
        phone: "",
        confirmPassword: ""
      });
      setPasswordStrength(0);
      setTouched({});

    } catch (err) {
      setMessage({
        type: "danger",
        text: err.response?.data?.message || "❌ Failed to create admin. Please try again."
      });
    } finally {
      setLoading(false);
    }
  };

  // Password requirements
  const passwordRequirements = [
    { text: "At least 8 characters", met: form.password.length >= 8 },
    { text: "Contains lowercase letter", met: /[a-z]/.test(form.password) },
    { text: "Contains uppercase letter", met: /[A-Z]/.test(form.password) },
    { text: "Contains number", met: /[0-9]/.test(form.password) },
    { text: "Contains special character", met: /[$@#&!]/.test(form.password) }
  ];

  return (
    <DashboardLayout role={role}>
      <div className="container-fluid px-4 py-4">
        
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 className="fw-bold mb-1" style={{ 
              background: 'linear-gradient(135deg, #0d6efd, #0dcaf0)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontSize: '2rem'
            }}>
              <i className="bi bi-shield-plus me-2"></i>
              Create New Admin
            </h2>
            <p className="text-muted mb-0">
              <i className="bi bi-person-badge me-2"></i>
              Add a new administrator to the system
            </p>
          </div>
          
          {/* Quick Stats */}
          <div className="d-flex gap-3">
            <div className="text-end">
              <small className="text-muted d-block">Admin Role</small>
              <span className="badge bg-primary rounded-pill px-3 py-2">
                <i className="bi bi-shield me-1"></i>
                Super Admin Access
              </span>
            </div>
          </div>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-8 col-md-10 col-12">

            {/* Main Card */}
            <div className="card border-0 shadow-lg" style={{ borderRadius: '30px', overflow: 'hidden' }}>
              
              {/* Card Header with Steps */}
              <div className="card-header bg-white border-0 pt-4 px-4">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="fw-bold mb-0">
                    <i className="bi bi-person-plus-fill text-primary me-2"></i>
                    Administrator Information
                  </h5>
                  <span className="badge bg-light text-dark px-3 py-2 rounded-pill">
                    <i className="bi bi-shield-check text-primary me-1"></i>
                    New Admin
                  </span>
                </div>
                
                {/* Progress Steps */}
                <div className="d-flex justify-content-between mb-2">
                  {[1, 2, 3].map((step) => (
                    <div key={step} className="text-center flex-grow-1">
                      <div className={`position-relative ${step < 3 ? 'step-line' : ''}`}>
                        <div className={`step-circle mx-auto mb-2 ${
                          (form.fullName && step === 1) || 
                          (form.email && form.phone && step === 2) ||
                          (form.password && form.confirmPassword && step === 3) 
                            ? 'completed' : ''
                        }`}>
                          {step}
                        </div>
                        <small className="text-muted d-none d-md-block">
                          {step === 1 && "Basic Info"}
                          {step === 2 && "Contact"}
                          {step === 3 && "Security"}
                        </small>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Alert Message */}
              {message && (
                <div className="px-4 pt-3">
                  <div className={`alert alert-${message.type} alert-dismissible fade show border-0`} 
                       style={{ borderRadius: '15px' }}>
                    <i className={`bi bi-${message.type === 'success' ? 'check-circle' : 'exclamation-triangle'} me-2`}></i>
                    {message.text}
                    <button 
                      type="button" 
                      className="btn-close" 
                      onClick={() => setMessage(null)}
                    ></button>
                  </div>
                </div>
              )}

              {/* Form */}
              <div className="card-body p-4">
                <form onSubmit={handleSubmit}>
                  
                  <div className="row g-4">
                    
                    {/* Full Name */}
                    <div className="col-12">
                      <label className="form-label fw-semibold">
                        <i className="bi bi-person-circle me-2 text-primary"></i>
                        Full Name <span className="text-danger">*</span>
                      </label>
                      <div className="input-group input-group-lg" style={{ borderRadius: '15px', overflow: 'hidden' }}>
                        <span className="input-group-text bg-light border-0">
                          <i className="bi bi-person"></i>
                        </span>
                        <input
                          type="text"
                          className={`form-control border-0 bg-light ${touched.fullName && !form.fullName ? 'is-invalid' : ''}`}
                          name="fullName"
                          placeholder="Enter full name"
                          value={form.fullName}
                          onChange={handleChange}
                          onBlur={() => handleBlur('fullName')}
                          required
                        />
                        {form.fullName && (
                          <span className="input-group-text bg-light border-0 text-success">
                            <i className="bi bi-check-circle-fill"></i>
                          </span>
                        )}
                      </div>
                      {touched.fullName && !form.fullName && (
                        <small className="text-danger mt-1 d-block">
                          <i className="bi bi-exclamation-circle me-1"></i>
                          Full name is required
                        </small>
                      )}
                    </div>

                    {/* Email */}
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        <i className="bi bi-envelope me-2 text-primary"></i>
                        Email Address <span className="text-danger">*</span>
                      </label>
                      <div className="input-group input-group-lg" style={{ borderRadius: '15px', overflow: 'hidden' }}>
                        <span className="input-group-text bg-light border-0">
                          <i className="bi bi-envelope"></i>
                        </span>
                        <input
                          type="email"
                          className={`form-control border-0 bg-light ${
                            touched.email && form.email && !validateEmail(form.email) ? 'is-invalid' : ''
                          }`}
                          name="email"
                          placeholder="admin@example.com"
                          value={form.email}
                          onChange={handleChange}
                          onBlur={() => handleBlur('email')}
                          required
                        />
                      </div>
                      {touched.email && form.email && !validateEmail(form.email) && (
                        <small className="text-danger mt-1 d-block">
                          <i className="bi bi-exclamation-circle me-1"></i>
                          Please enter a valid email
                        </small>
                      )}
                    </div>

                    {/* Phone */}
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        <i className="bi bi-telephone me-2 text-primary"></i>
                        Phone Number <span className="text-danger">*</span>
                      </label>
                      <div className="input-group input-group-lg" style={{ borderRadius: '15px', overflow: 'hidden' }}>
                        <span className="input-group-text bg-light border-0">
                          <i className="bi bi-telephone"></i>
                        </span>
                        <input
                          type="tel"
                          className={`form-control border-0 bg-light ${
                            touched.phone && form.phone && !validatePhone(form.phone) ? 'is-invalid' : ''
                          }`}
                          name="phone"
                          placeholder="9876543210"
                          maxLength="10"
                          value={form.phone}
                          onChange={(e) => {
                            const value = e.target.value.replace(/[^0-9]/g, '');
                            handleChange({ target: { name: 'phone', value } });
                          }}
                          onBlur={() => handleBlur('phone')}
                          required
                        />
                      </div>
                      {touched.phone && form.phone && !validatePhone(form.phone) && (
                        <small className="text-danger mt-1 d-block">
                          <i className="bi bi-exclamation-circle me-1"></i>
                          Phone must be 10 digits
                        </small>
                      )}
                    </div>

                    {/* Password */}
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        <i className="bi bi-lock me-2 text-primary"></i>
                        Password <span className="text-danger">*</span>
                      </label>
                      <div className="input-group input-group-lg" style={{ borderRadius: '15px', overflow: 'hidden' }}>
                        <span className="input-group-text bg-light border-0">
                          <i className="bi bi-lock"></i>
                        </span>
                        <input
                          type={showPassword ? "text" : "password"}
                          className={`form-control border-0 bg-light ${
                            touched.password && form.password && !validatePassword(form.password) ? 'is-invalid' : ''
                          }`}
                          name="password"
                          placeholder="Enter password"
                          value={form.password}
                          onChange={handleChange}
                          onBlur={() => handleBlur('password')}
                          required
                        />
                        <button
                          type="button"
                          className="btn btn-light border-0"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          <i className={`bi bi-${showPassword ? 'eye-slash' : 'eye'}`}></i>
                        </button>
                      </div>

                      {/* Password Strength Meter */}
                      {form.password && (
                        <div className="mt-2">
                          <div className="d-flex justify-content-between align-items-center mb-1">
                            <small className="text-muted">Password strength</small>
                            <small className={`text-${getPasswordStrengthColor()} fw-bold`}>
                              {getPasswordStrengthText()}
                            </small>
                          </div>
                          <div className="progress" style={{ height: '6px', borderRadius: '10px' }}>
                            <div 
                              className={`progress-bar bg-${getPasswordStrengthColor()}`}
                              role="progressbar"
                              style={{ width: `${passwordStrength}%` }}
                              aria-valuenow={passwordStrength}
                              aria-valuemin="0"
                              aria-valuemax="100"
                            ></div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Confirm Password */}
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        <i className="bi bi-lock-fill me-2 text-primary"></i>
                        Confirm Password <span className="text-danger">*</span>
                      </label>
                      <div className="input-group input-group-lg" style={{ borderRadius: '15px', overflow: 'hidden' }}>
                        <span className="input-group-text bg-light border-0">
                          <i className="bi bi-lock-fill"></i>
                        </span>
                        <input
                          type={showConfirmPassword ? "text" : "password"}
                          className={`form-control border-0 bg-light ${
                            touched.confirmPassword && form.confirmPassword && form.password !== form.confirmPassword ? 'is-invalid' : ''
                          }`}
                          name="confirmPassword"
                          placeholder="Confirm password"
                          value={form.confirmPassword}
                          onChange={handleChange}
                          onBlur={() => handleBlur('confirmPassword')}
                          required
                        />
                        <button
                          type="button"
                          className="btn btn-light border-0"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        >
                          <i className={`bi bi-${showConfirmPassword ? 'eye-slash' : 'eye'}`}></i>
                        </button>
                      </div>
                      {touched.confirmPassword && form.password !== form.confirmPassword && (
                        <small className="text-danger mt-1 d-block">
                          <i className="bi bi-exclamation-circle me-1"></i>
                          Passwords do not match
                        </small>
                      )}
                    </div>

                    {/* Password Requirements */}
                    {form.password && (
                      <div className="col-12">
                        <div className="bg-light p-3 rounded-3">
                          <small className="fw-semibold d-block mb-2">Password requirements:</small>
                          <div className="row g-2">
                            {passwordRequirements.map((req, index) => (
                              <div key={index} className="col-md-6">
                                <small className={`d-flex align-items-center gap-2 ${req.met ? 'text-success' : 'text-muted'}`}>
                                  <i className={`bi bi-${req.met ? 'check-circle-fill' : 'circle'}`}></i>
                                  {req.text}
                                </small>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="d-flex gap-3 mt-4">
                    <button
                      type="submit"
                      className="btn btn-primary btn-lg flex-grow-1"
                      disabled={loading}
                      style={{ borderRadius: '15px', padding: '15px' }}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                          Creating Admin...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-shield-plus me-2"></i>
                          Create Admin
                        </>
                      )}
                    </button>
                    
                    <button
                      type="button"
                      className="btn btn-light btn-lg"
                      style={{ borderRadius: '15px', padding: '15px 25px' }}
                      onClick={() => {
                        if (window.confirm("Clear all form fields?")) {
                          setForm({
                            fullName: "",
                            email: "",
                            password: "",
                            phone: "",
                            confirmPassword: ""
                          });
                          setPasswordStrength(0);
                          setTouched({});
                        }
                      }}
                    >
                      <i className="bi bi-arrow-counterclockwise"></i>
                    </button>
                  </div>

                </form>
              </div>

              {/* Footer Note */}
              <div className="card-footer bg-white border-0 px-4 pb-4">
                <div className="alert alert-info bg-opacity-10 border-0 mb-0" style={{ borderRadius: '15px' }}>
                  <div className="d-flex align-items-center gap-3">
                    <i className="bi bi-info-circle-fill text-info fs-4"></i>
                    <div>
                      <small className="fw-semibold d-block">Admin Privileges:</small>
                      <small className="text-muted">
                        New admins will have full access to manage users, view reports, 
                        and configure system settings.
                      </small>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Quick Tips Card */}
            <div className="card border-0 shadow-sm mt-4" style={{ borderRadius: '20px' }}>
              <div className="card-body p-4">
                <h6 className="fw-bold mb-3">
                  <i className="bi bi-lightbulb text-warning me-2"></i>
                  Quick Tips
                </h6>
                <div className="row g-3">
                  <div className="col-md-4">
                    <div className="d-flex align-items-center gap-2">
                      <div className="bg-primary bg-opacity-10 p-2 rounded-3">
                        <i className="bi bi-shield text-primary"></i>
                      </div>
                      <small>Use company email</small>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="d-flex align-items-center gap-2">
                      <div className="bg-success bg-opacity-10 p-2 rounded-3">
                        <i className="bi bi-lock text-success"></i>
                      </div>
                      <small>Strong password required</small>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="d-flex align-items-center gap-2">
                      <div className="bg-info bg-opacity-10 p-2 rounded-3">
                        <i className="bi bi-telephone text-info"></i>
                      </div>
                      <small>Valid phone number</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Custom Styles */}
        <style jsx>{`
          .step-circle {
            width: 35px;
            height: 35px;
            background: #f8f9fa;
            border: 2px solid #dee2e6;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            color: #6c757d;
            position: relative;
            z-index: 1;
            transition: all 0.3s ease;
          }
          
          .step-circle.completed {
            background: #0d6efd;
            border-color: #0d6efd;
            color: white;
          }
          
          .step-line::after {
            content: '';
            position: absolute;
            top: 17px;
            left: 50%;
            width: 100%;
            height: 2px;
            background: #dee2e6;
            z-index: 0;
          }
          
          .step-line:last-child::after {
            display: none;
          }
          
          .input-group-lg .form-control,
          .input-group-lg .btn {
            height: 55px;
          }
          
          .btn-primary {
            background: linear-gradient(135deg, #0d6efd, #0b5ed7);
            border: none;
            transition: all 0.3s ease;
          }
          
          .btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 25px rgba(13, 110, 253, 0.4);
          }
          
          .btn-primary:disabled {
            background: #6c757d;
            transform: none;
          }
          
          @media (max-width: 768px) {
            .container-fluid {
              padding: 16px !important;
            }
          }
        `}</style>

      </div>
    </DashboardLayout>
  );
}