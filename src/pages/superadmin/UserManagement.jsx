
// import { useEffect, useState, useMemo } from "react";
// import API from "../../api/api";
// import DashboardLayout from "../../layout/DashboardLayout";

// export default function UserManagement() {

//   const role = localStorage.getItem("role");

//   const [users, setUsers] = useState([]);
//   const [search, setSearch] = useState("");
//   const [filterRole, setFilterRole] = useState("ALL");

//   // Pagination
//   const [currentPage, setCurrentPage] = useState(1);
//   const [pageSize, setPageSize] = useState(5);

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const fetchUsers = async () => {
//     try {
//       const res = await API.get("/super-admin/users");
//       setUsers(res.data.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // ===== FILTERED USERS =====
//   const filteredUsers = useMemo(() => {
//     return users.filter((user) => {
//       const matchesSearch =
//         user.fullName.toLowerCase().includes(search.toLowerCase()) ||
//         user.email.toLowerCase().includes(search.toLowerCase());

//       const matchesRole =
//         filterRole === "ALL" || user.role === filterRole;

//       return matchesSearch && matchesRole;
//     });
//   }, [users, search, filterRole]);

//   // ===== PAGINATION LOGIC =====
//   const totalPages = Math.ceil(filteredUsers.length / pageSize);

//   const paginatedUsers = filteredUsers.slice(
//     (currentPage - 1) * pageSize,
//     currentPage * pageSize
//   );

//   const changeStatus = async (userId, status) => {
//     try {
//       await API.put(`/super-admin/users/${userId}/status?active=${!status}`);
//       fetchUsers();
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   return (
//     <DashboardLayout role={role}>

//       <div className="card shadow-sm border-0 p-4">

//         {/* HEADER */}
//         <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
//           <h4 className="fw-bold mb-2">User Management</h4>
//           <div className="text-muted">
//             Total: <strong>{filteredUsers.length}</strong>
//           </div>
//         </div>

//         {/* SEARCH + FILTER + PAGE SIZE */}
//         <div className="row g-3 mb-4">

//           <div className="col-lg-4 col-md-6 col-12">
//             <input
//               type="text"
//               className="form-control"
//               placeholder="🔍 Search name or email..."
//               value={search}
//               onChange={(e) => {
//                 setSearch(e.target.value);
//                 setCurrentPage(1);
//               }}
//             />
//           </div>

//           <div className="col-lg-3 col-md-6 col-12">
//             <select
//               className="form-select"
//               value={filterRole}
//               onChange={(e) => {
//                 setFilterRole(e.target.value);
//                 setCurrentPage(1);
//               }}
//             >
//               <option value="ALL">All Roles</option>
//               <option value="SUPER_ADMIN">Super Admin</option>
//               <option value="ADMIN">Admin</option>
//               <option value="DOCTOR">Doctor</option>
//               <option value="PATIENT">Patient</option>
//             </select>
//           </div>

//           <div className="col-lg-2 col-md-6 col-12">
//             <select
//               className="form-select"
//               value={pageSize}
//               onChange={(e) => {
//                 setPageSize(Number(e.target.value));
//                 setCurrentPage(1);
//               }}
//             >
//               <option value={5}>5 / page</option>
//               <option value={10}>10 / page</option>
//               <option value={20}>20 / page</option>
//             </select>
//           </div>

//         </div>

//         {/* TABLE */}
//         <div className="table-responsive">
//           <table className="table table-hover align-middle">

//             <thead className="table-dark">
//               <tr>
//                 <th>ID</th>
//                 <th>Name</th>
//                 <th>Email</th>
//                 <th>Role</th>
//                 <th>Status</th>
//                 <th className="text-center">Action</th>
//               </tr>
//             </thead>

//             <tbody>
//               {paginatedUsers.length === 0 ? (
//                 <tr>
//                   <td colSpan="6" className="text-center text-muted py-4">
//                     No users found
//                   </td>
//                 </tr>
//               ) : (
//                 paginatedUsers.map((user) => (
//                   <tr key={user.userId}>
//                     <td>{user.userId}</td>
//                     <td className="fw-semibold">{user.fullName}</td>
//                     <td>{user.email}</td>

//                     <td>
//                       <span className={`badge ${
//                         user.role === "SUPER_ADMIN" ? "bg-danger" :
//                         user.role === "ADMIN" ? "bg-primary" :
//                         user.role === "DOCTOR" ? "bg-success" :
//                         "bg-warning text-dark"
//                       }`}>
//                         {user.role}
//                       </span>
//                     </td>

//                     <td>
//                       <span className={`badge ${
//                         user.isActive ? "bg-success" : "bg-secondary"
//                       }`}>
//                         {user.isActive ? "Active" : "Inactive"}
//                       </span>
//                     </td>

//                     <td className="text-center">
//                       <button
//                         className={`btn btn-sm ${
//                           user.isActive ? "btn-outline-danger" : "btn-outline-success"
//                         }`}
//                         onClick={() => changeStatus(user.userId, user.isActive)}
//                       >
//                         {user.isActive ? "Deactivate" : "Activate"}
//                       </button>
//                     </td>

//                   </tr>
//                 ))
//               )}
//             </tbody>

//           </table>
//         </div>

//         {/* PAGINATION */}
//         <Pagination
//           totalPages={totalPages}
//           currentPage={currentPage}
//           setCurrentPage={setCurrentPage}
//         />

//       </div>

//     </DashboardLayout>
//   );
// }

// /* ================= PAGINATION COMPONENT ================= */
// function Pagination({ totalPages, currentPage, setCurrentPage }) {

//   if (totalPages <= 1) return null;

//   return (
//     <div className="d-flex justify-content-center mt-4">
//       <nav>
//         <ul className="pagination pagination-sm">

//           <li className={`page-item ${currentPage === 1 && "disabled"}`}>
//             <button
//               className="page-link"
//               onClick={() => setCurrentPage(currentPage - 1)}
//             >
//               Prev
//             </button>
//           </li>

//           {[...Array(totalPages)].map((_, index) => (
//             <li
//               key={index}
//               className={`page-item ${currentPage === index + 1 && "active"}`}
//             >
//               <button
//                 className="page-link"
//                 onClick={() => setCurrentPage(index + 1)}
//               >
//                 {index + 1}
//               </button>
//             </li>
//           ))}

//           <li className={`page-item ${currentPage === totalPages && "disabled"}`}>
//             <button
//               className="page-link"
//               onClick={() => setCurrentPage(currentPage + 1)}
//             >
//               Next
//             </button>
//           </li>

//         </ul>
//       </nav>
//     </div>
//   );
// }
import { useEffect, useState, useMemo } from "react";
import API from "../../api/api";
import DashboardLayout from "../../layout/DashboardLayout";

export default function UserManagement() {
  const role = localStorage.getItem("role");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  
  // Filter states
  const [search, setSearch] = useState("");
  const [filterRole, setFilterRole] = useState("ALL");
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [sortBy, setSortBy] = useState("userId");
  const [sortOrder, setSortOrder] = useState("asc");
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  
  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [bulkAction, setBulkAction] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await API.get("/super-admin/users");
      setUsers(res.data.data);
    } catch (err) {
      console.error(err);
      // Show error toast
      alert("Failed to fetch users. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // ===== FILTERED AND SORTED USERS =====
  const filteredUsers = useMemo(() => {
    let filtered = users.filter((user) => {
      // Search filter
      const matchesSearch =
        user.fullName?.toLowerCase().includes(search.toLowerCase()) ||
        user.email?.toLowerCase().includes(search.toLowerCase()) ||
        user.userId?.toString().includes(search);

      // Role filter
      const matchesRole = filterRole === "ALL" || user.role === filterRole;

      // Status filter
      const matchesStatus = 
        filterStatus === "ALL" || 
        (filterStatus === "active" && user.isActive) ||
        (filterStatus === "inactive" && !user.isActive);

      return matchesSearch && matchesRole && matchesStatus;
    });

    // Sorting
    filtered.sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];

      if (sortBy === "fullName") {
        aValue = a.fullName?.toLowerCase();
        bValue = b.fullName?.toLowerCase();
      } else if (sortBy === "email") {
        aValue = a.email?.toLowerCase();
        bValue = b.email?.toLowerCase();
      }

      if (aValue < bValue) return sortOrder === "asc" ? -1 : 1;
      if (aValue > bValue) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [users, search, filterRole, filterStatus, sortBy, sortOrder]);

  // ===== PAGINATION =====
  const totalPages = Math.ceil(filteredUsers.length / pageSize);
  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // ===== SELECTION HANDLERS =====
  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(paginatedUsers.map(user => user.userId));
    }
    setSelectAll(!selectAll);
  };

  const handleSelectUser = (userId) => {
    if (selectedUsers.includes(userId)) {
      setSelectedUsers(selectedUsers.filter(id => id !== userId));
      setSelectAll(false);
    } else {
      setSelectedUsers([...selectedUsers, userId]);
    }
  };

  // ===== STATUS CHANGE =====
  const changeStatus = async (userId, currentStatus) => {
    try {
      const newStatus = !currentStatus;
      await API.put(`/super-admin/users/${userId}/status?active=${newStatus}`);
      
      // Update local state
      setUsers(users.map(user => 
        user.userId === userId 
          ? { ...user, isActive: newStatus }
          : user
      ));
      
      // Show success message
      alert(`User ${newStatus ? 'activated' : 'deactivated'} successfully`);
    } catch (err) {
      console.error(err);
      alert("Failed to update user status");
    }
  };

  // ===== BULK ACTION =====
  const handleBulkAction = async (action) => {
    if (selectedUsers.length === 0) {
      alert("Please select users first");
      return;
    }

    const confirmMessage = `Are you sure you want to ${action} ${selectedUsers.length} selected user(s)?`;
    if (!window.confirm(confirmMessage)) return;

    try {
      setLoading(true);
      await API.post("/super-admin/users/bulk-action", {
        userIds: selectedUsers,
        action: action
      });
      
      await fetchUsers();
      setSelectedUsers([]);
      setSelectAll(false);
      alert(`Bulk ${action} completed successfully`);
    } catch (err) {
      console.error(err);
      alert(`Failed to perform bulk ${action}`);
    } finally {
      setLoading(false);
    }
  };

  // ===== EXPORT DATA =====
  const exportToCSV = () => {
    const headers = ["ID", "Name", "Email", "Role", "Status", "Last Login"];
    const csvData = filteredUsers.map(user => [
      user.userId,
      user.fullName,
      user.email,
      user.role,
      user.isActive ? "Active" : "Inactive",
      user.lastLogin || "Never"
    ]);

    const csvContent = [
      headers.join(","),
      ...csvData.map(row => row.join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `users_export_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  // Loading skeleton
  if (loading) {
    return (
      <DashboardLayout role={role}>
        <div className="container-fluid py-4">
          <div className="text-center">
            <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }} role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3 text-muted">Loading users...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  // Stats cards
  const stats = {
    total: users.length,
    active: users.filter(u => u.isActive).length,
    inactive: users.filter(u => !u.isActive).length,
    doctors: users.filter(u => u.role === "DOCTOR").length,
    patients: users.filter(u => u.role === "PATIENT").length,
    admins: users.filter(u => u.role === "ADMIN" || u.role === "SUPER_ADMIN").length
  };

  return (
    <DashboardLayout role={role}>
      <div className="container-fluid px-4 py-4">

        {/* Header with Gradient */}
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
          <div>
            <h2 className="fw-bold mb-1" style={{ 
              background: 'linear-gradient(135deg, #0d6efd, #0dcaf0)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontSize: '2.2rem'
            }}>
              <i className="bi bi-people-fill me-2"></i>
              User Management
            </h2>
            <p className="text-muted mb-0">
              <i className="bi bi-grid me-2"></i>
              Manage users, roles, and permissions
            </p>
          </div>
          <div className="d-flex gap-2">
            <button 
              className="btn btn-light border shadow-sm" 
              onClick={fetchUsers}
              style={{ borderRadius: '12px', padding: '10px 20px' }}
            >
              <i className="bi bi-arrow-repeat me-2"></i>
              Refresh
            </button>
            <button 
              className="btn btn-success shadow-sm" 
              onClick={exportToCSV}
              style={{ borderRadius: '12px', padding: '10px 20px' }}
            >
              <i className="bi bi-download me-2"></i>
              Export CSV
            </button>
            <button 
              className="btn btn-primary shadow-sm" 
              onClick={() => window.location.href = '/create-admin'}
              style={{ borderRadius: '12px', padding: '10px 20px' }}
            >
              <i className="bi bi-plus-circle me-2"></i>
              Create Admin
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="row g-3 mb-4">
          <div className="col-md-3">
            <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
              <div className="card-body p-3">
                <div className="d-flex align-items-center">
                  <div className="bg-primary bg-opacity-10 p-3 rounded-3 me-3">
                    <i className="bi bi-people text-primary fs-4"></i>
                  </div>
                  <div>
                    <h6 className="text-muted mb-1">Total Users</h6>
                    <h3 className="fw-bold mb-0">{stats.total}</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="col-md-3">
            <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
              <div className="card-body p-3">
                <div className="d-flex align-items-center">
                  <div className="bg-success bg-opacity-10 p-3 rounded-3 me-3">
                    <i className="bi bi-check-circle text-success fs-4"></i>
                  </div>
                  <div>
                    <h6 className="text-muted mb-1">Active Users</h6>
                    <h3 className="fw-bold mb-0">{stats.active}</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="col-md-3">
            <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
              <div className="card-body p-3">
                <div className="d-flex align-items-center">
                  <div className="bg-warning bg-opacity-10 p-3 rounded-3 me-3">
                    <i className="bi bi-exclamation-circle text-warning fs-4"></i>
                  </div>
                  <div>
                    <h6 className="text-muted mb-1">Inactive Users</h6>
                    <h3 className="fw-bold mb-0">{stats.inactive}</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="col-md-3">
            <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
              <div className="card-body p-3">
                <div className="d-flex align-items-center">
                  <div className="bg-info bg-opacity-10 p-3 rounded-3 me-3">
                    <i className="bi bi-person-badge text-info fs-4"></i>
                  </div>
                  <div>
                    <h6 className="text-muted mb-1">Doctors</h6>
                    <h3 className="fw-bold mb-0">{stats.doctors}</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Card */}
        <div className="card border-0 shadow-lg" style={{ borderRadius: '25px', overflow: 'hidden' }}>
          
          {/* Filters Section */}
          <div className="card-header bg-white border-0 pt-4 px-4">
            <div className="row g-3">
              
              {/* Search */}
              <div className="col-lg-4 col-md-6">
                <div className="input-group" style={{ borderRadius: '12px', overflow: 'hidden' }}>
                  <span className="input-group-text bg-light border-0">
                    <i className="bi bi-search"></i>
                  </span>
                  <input
                    type="text"
                    className="form-control border-0 bg-light"
                    placeholder="Search by name, email or ID..."
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setCurrentPage(1);
                    }}
                  />
                  {search && (
                    <button 
                      className="btn btn-light border-0"
                      onClick={() => setSearch("")}
                    >
                      <i className="bi bi-x"></i>
                    </button>
                  )}
                </div>
              </div>

              {/* Role Filter */}
              <div className="col-lg-2 col-md-6">
                <select
                  className="form-select bg-light border-0"
                  style={{ borderRadius: '12px', height: '45px' }}
                  value={filterRole}
                  onChange={(e) => {
                    setFilterRole(e.target.value);
                    setCurrentPage(1);
                  }}
                >
                  <option value="ALL">🎭 All Roles</option>
                  <option value="SUPER_ADMIN">👑 Super Admin</option>
                  <option value="ADMIN">⚙️ Admin</option>
                  <option value="DOCTOR">👨‍⚕️ Doctor</option>
                  <option value="PATIENT">👤 Patient</option>
                </select>
              </div>

              {/* Status Filter */}
              <div className="col-lg-2 col-md-6">
                <select
                  className="form-select bg-light border-0"
                  style={{ borderRadius: '12px', height: '45px' }}
                  value={filterStatus}
                  onChange={(e) => {
                    setFilterStatus(e.target.value);
                    setCurrentPage(1);
                  }}
                >
                  <option value="ALL">📊 All Status</option>
                  <option value="active">✅ Active</option>
                  <option value="inactive">⭕ Inactive</option>
                </select>
              </div>

              {/* Sort By */}
              <div className="col-lg-2 col-md-6">
                <select
                  className="form-select bg-light border-0"
                  style={{ borderRadius: '12px', height: '45px' }}
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="userId">🆔 Sort by ID</option>
                  <option value="fullName">📝 Sort by Name</option>
                  <option value="email">📧 Sort by Email</option>
                  <option value="role">🎭 Sort by Role</option>
                </select>
              </div>

              {/* Page Size */}
              <div className="col-lg-2 col-md-6">
                <select
                  className="form-select bg-light border-0"
                  style={{ borderRadius: '12px', height: '45px' }}
                  value={pageSize}
                  onChange={(e) => {
                    setPageSize(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                >
                  <option value={5}>5 per page</option>
                  <option value={10}>10 per page</option>
                  <option value={20}>20 per page</option>
                  <option value={50}>50 per page</option>
                </select>
              </div>

            </div>
          </div>

          {/* Bulk Actions */}
          {selectedUsers.length > 0 && (
            <div className="bg-light p-3 mx-4 mt-3 rounded-3">
              <div className="d-flex align-items-center gap-3 flex-wrap">
                <span className="fw-bold">
                  <i className="bi bi-check-circle-fill text-primary me-2"></i>
                  {selectedUsers.length} user(s) selected
                </span>
                <button 
                  className="btn btn-success btn-sm rounded-pill px-3"
                  onClick={() => handleBulkAction("activate")}
                >
                  <i className="bi bi-check-circle me-1"></i>
                  Activate All
                </button>
                <button 
                  className="btn btn-danger btn-sm rounded-pill px-3"
                  onClick={() => handleBulkAction("deactivate")}
                >
                  <i className="bi bi-x-circle me-1"></i>
                  Deactivate All
                </button>
                <button 
                  className="btn btn-outline-secondary btn-sm rounded-pill px-3"
                  onClick={() => {
                    setSelectedUsers([]);
                    setSelectAll(false);
                  }}
                >
                  <i className="bi bi-x me-1"></i>
                  Clear Selection
                </button>
              </div>
            </div>
          )}

          {/* Table */}
          <div className="card-body p-4">
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="bg-light">
                  <tr>
                    <th width="50">
                      <input
                        type="checkbox"
                        className="form-check-input"
                        checked={selectAll && paginatedUsers.length > 0}
                        onChange={handleSelectAll}
                      />
                    </th>
                    <th 
                      className="cursor-pointer"
                      onClick={() => {
                        setSortBy('userId');
                        setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
                      }}
                    >
                      ID 
                      {sortBy === 'userId' && (
                        <i className={`bi bi-arrow-${sortOrder === 'asc' ? 'up' : 'down'} ms-1`}></i>
                      )}
                    </th>
                    <th 
                      className="cursor-pointer"
                      onClick={() => {
                        setSortBy('fullName');
                        setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
                      }}
                    >
                      Name
                      {sortBy === 'fullName' && (
                        <i className={`bi bi-arrow-${sortOrder === 'asc' ? 'up' : 'down'} ms-1`}></i>
                      )}
                    </th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th className="text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedUsers.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="text-center py-5">
                        <i className="bi bi-inbox fs-1 text-muted d-block mb-3"></i>
                        <h5 className="text-muted">No users found</h5>
                        <p className="text-muted small">Try adjusting your filters</p>
                      </td>
                    </tr>
                  ) : (
                    paginatedUsers.map((user) => (
                      <tr key={user.userId} className="user-row">
                        <td>
                          <input
                            type="checkbox"
                            className="form-check-input"
                            checked={selectedUsers.includes(user.userId)}
                            onChange={() => handleSelectUser(user.userId)}
                          />
                        </td>
                        <td className="fw-bold">#{user.userId}</td>
                        <td>
                          <div className="d-flex align-items-center">
                            <div className={`rounded-circle bg-${getRoleColor(user.role)} bg-opacity-10 p-2 me-2`}>
                              <i className={`bi bi-${getRoleIcon(user.role)} text-${getRoleColor(user.role)}`}></i>
                            </div>
                            <div>
                              <div className="fw-semibold">{user.fullName}</div>
                              <small className="text-muted">{user.specialization || ''}</small>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className="text-muted small">{user.email}</span>
                        </td>
                        <td>
                          <span className={`badge bg-${getRoleBadge(user.role)} bg-opacity-10 text-${getRoleBadge(user.role)} px-3 py-2 rounded-pill`}>
                            <i className={`bi bi-${getRoleIcon(user.role)} me-1`}></i>
                            {user.role.replace('_', ' ')}
                          </span>
                        </td>
                        <td>
                          <span className={`badge ${user.isActive ? 'bg-success' : 'bg-secondary'} bg-opacity-10 text-${user.isActive ? 'success' : 'secondary'} px-3 py-2 rounded-pill`}>
                            <span className={`bg-${user.isActive ? 'success' : 'secondary'} rounded-circle me-1`} style={{ width: '8px', height: '8px', display: 'inline-block' }}></span>
                            {user.isActive ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                        <td className="text-center">
                          <div className="dropdown">
                            <button 
                              className="btn btn-light btn-sm rounded-circle" 
                              data-bs-toggle="dropdown"
                              style={{ width: '35px', height: '35px' }}
                            >
                              <i className="bi bi-three-dots-vertical"></i>
                            </button>
                            <ul className="dropdown-menu dropdown-menu-end shadow border-0" style={{ borderRadius: '12px' }}>
                              <li>
                                <button 
                                  className="dropdown-item"
                                  onClick={() => setSelectedUser(user)}
                                >
                                  <i className="bi bi-eye me-2"></i>
                                  View Details
                                </button>
                              </li>
                              <li>
                                <button 
                                  className="dropdown-item"
                                  onClick={() => {/* Navigate to edit */}}
                                >
                                  <i className="bi bi-pencil me-2"></i>
                                  Edit User
                                </button>
                              </li>
                              <li><hr className="dropdown-divider" /></li>
                              <li>
                                <button 
                                  className={`dropdown-item ${user.isActive ? 'text-danger' : 'text-success'}`}
                                  onClick={() => changeStatus(user.userId, user.isActive)}
                                >
                                  <i className={`bi bi-${user.isActive ? 'x-circle' : 'check-circle'} me-2`}></i>
                                  {user.isActive ? 'Deactivate' : 'Activate'}
                                </button>
                              </li>
                            </ul>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="d-flex justify-content-between align-items-center mt-4 flex-wrap gap-3">
                <div className="text-muted small">
                  Showing {((currentPage - 1) * pageSize) + 1} to {Math.min(currentPage * pageSize, filteredUsers.length)} of {filteredUsers.length} entries
                </div>
                
                <nav aria-label="Page navigation">
                  <ul className="pagination pagination-md mb-0">
                    <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                      <button 
                        className="page-link" 
                        onClick={() => setCurrentPage(1)}
                        style={{ borderRadius: '10px 0 0 10px' }}
                      >
                        <i className="bi bi-chevron-double-left"></i>
                      </button>
                    </li>
                    <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                      <button 
                        className="page-link" 
                        onClick={() => setCurrentPage(currentPage - 1)}
                      >
                        <i className="bi bi-chevron-left"></i>
                      </button>
                    </li>
                    
                    {[...Array(totalPages)].map((_, index) => {
                      const pageNum = index + 1;
                      // Show limited page numbers
                      if (
                        pageNum === 1 ||
                        pageNum === totalPages ||
                        (pageNum >= currentPage - 1 && pageNum <= currentPage + 1)
                      ) {
                        return (
                          <li key={index} className={`page-item ${currentPage === pageNum ? 'active' : ''}`}>
                            <button 
                              className="page-link" 
                              onClick={() => setCurrentPage(pageNum)}
                            >
                              {pageNum}
                            </button>
                          </li>
                        );
                      } else if (
                        pageNum === currentPage - 2 ||
                        pageNum === currentPage + 2
                      ) {
                        return <li key={index} className="page-item disabled"><span className="page-link">...</span></li>;
                      }
                      return null;
                    })}
                    
                    <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                      <button 
                        className="page-link" 
                        onClick={() => setCurrentPage(currentPage + 1)}
                      >
                        <i className="bi bi-chevron-right"></i>
                      </button>
                    </li>
                    <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                      <button 
                        className="page-link" 
                        onClick={() => setCurrentPage(totalPages)}
                        style={{ borderRadius: '0 10px 10px 0' }}
                      >
                        <i className="bi bi-chevron-double-right"></i>
                      </button>
                    </li>
                  </ul>
                </nav>

                <select
                  className="form-select w-auto"
                  value={pageSize}
                  onChange={(e) => {
                    setPageSize(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  style={{ borderRadius: '10px' }}
                >
                  <option value={5}>5 per page</option>
                  <option value={10}>10 per page</option>
                  <option value={20}>20 per page</option>
                  <option value={50}>50 per page</option>
                </select>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* User Details Modal */}
      {selectedUser && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0" style={{ borderRadius: '25px' }}>
              <div className="modal-header border-0">
                <h5 className="modal-title fw-bold">
                  <i className="bi bi-person-circle me-2"></i>
                  User Details
                </h5>
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={() => setSelectedUser(null)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="text-center mb-4">
                  <div className="bg-primary bg-opacity-10 rounded-circle p-4 d-inline-block">
                    <i className="bi bi-person text-primary" style={{ fontSize: '4rem' }}></i>
                  </div>
                  <h4 className="mt-3 mb-1">{selectedUser.fullName}</h4>
                  <span className={`badge bg-${getRoleBadge(selectedUser.role)} rounded-pill px-3 py-2`}>
                    {selectedUser.role}
                  </span>
                </div>
                
                <div className="row g-3">
                  <div className="col-6">
                    <div className="bg-light p-3 rounded-3">
                      <small className="text-muted d-block">Email</small>
                      <span className="fw-bold">{selectedUser.email}</span>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="bg-light p-3 rounded-3">
                      <small className="text-muted d-block">Status</small>
                      <span className={`badge ${selectedUser.isActive ? 'bg-success' : 'bg-secondary'}`}>
                        {selectedUser.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="bg-light p-3 rounded-3">
                      <small className="text-muted d-block">User ID</small>
                      <span className="fw-bold">#{selectedUser.userId}</span>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="bg-light p-3 rounded-3">
                      <small className="text-muted d-block">Last Login</small>
                      <span className="fw-bold">{selectedUser.lastLogin || 'Never'}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer border-0">
                <button 
                  type="button" 
                  className="btn btn-light rounded-pill px-4"
                  onClick={() => setSelectedUser(null)}
                >
                  Close
                </button>
                <button 
                  type="button" 
                  className="btn btn-primary rounded-pill px-4"
                  onClick={() => {
                    changeStatus(selectedUser.userId, selectedUser.isActive);
                    setSelectedUser(null);
                  }}
                >
                  {selectedUser.isActive ? 'Deactivate' : 'Activate'} User
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .cursor-pointer {
          cursor: pointer;
          user-select: none;
        }
        .user-row {
          transition: all 0.3s ease;
        }
        .user-row:hover {
          background-color: #f8f9fa;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
        }
        .page-item.active .page-link {
          background: linear-gradient(135deg, #0d6efd, #0b5ed7);
          border-color: #0d6efd;
        }
        .page-link {
          color: #0d6efd;
          border: none;
          margin: 0 2px;
          border-radius: 8px !important;
        }
        .page-item.disabled .page-link {
          background: transparent;
          color: #6c757d;
        }
        .dropdown-item {
          padding: 10px 20px;
          transition: all 0.2s ease;
        }
        .dropdown-item:hover {
          background: #f8f9fa;
          transform: translateX(5px);
        }
        @media (max-width: 768px) {
          .container-fluid {
            padding: 16px !important;
          }
        }
      `}</style>

    </DashboardLayout>
  );
}

// Helper functions
function getRoleColor(role) {
  switch(role) {
    case "SUPER_ADMIN": return "danger";
    case "ADMIN": return "primary";
    case "DOCTOR": return "success";
    case "PATIENT": return "warning";
    default: return "secondary";
  }
}

function getRoleIcon(role) {
  switch(role) {
    case "SUPER_ADMIN": return "crown";
    case "ADMIN": return "gear";
    case "DOCTOR": return "heart-pulse";
    case "PATIENT": return "person";
    default: return "person";
  }
}

function getRoleBadge(role) {
  switch(role) {
    case "SUPER_ADMIN": return "danger";
    case "ADMIN": return "primary";
    case "DOCTOR": return "success";
    case "PATIENT": return "warning";
    default: return "secondary";
  }
}