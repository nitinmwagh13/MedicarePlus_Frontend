// import { useEffect, useState } from "react";
// import API from "../../api/api";
// import DashboardLayout from "../../layout/DashboardLayout";

// export default function UserManagement() {

//   const role = localStorage.getItem("role");
//   const [users, setUsers] = useState([]);

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const fetchUsers = async () => {
//     const res = await API.get("/super-admin/users");
//     setUsers(res.data.data);
//   };

//   return (
//     <DashboardLayout role={role}>
//       <h3>User Management</h3>

//       <table className="table table-bordered mt-3">
//         <thead className="table-dark">
//           <tr>
//             <th>ID</th>
//             <th>Name</th>
//             <th>Email</th>
//             <th>Role</th>
//             <th>Status</th>
//           </tr>
//         </thead>
//         <tbody>
//           {users.map(user => (
//             <tr key={user.userId}>
//               <td>{user.userId}</td>
//               <td>{user.fullName}</td>
//               <td>{user.email}</td>
//               <td>{user.role}</td>
//               <td>{user.isActive ? "Active" : "Inactive"}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </DashboardLayout>
//   );
// }

import { useEffect, useState } from "react";
import API from "../../api/api";
import DashboardLayout from "../../layout/DashboardLayout";

export default function UserManagement() {

  const role = localStorage.getItem("role");
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [filterRole, setFilterRole] = useState("ALL");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await API.get("/super-admin/users");
      setUsers(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  // ===== FILTER LOGIC =====
  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.fullName.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase());

    const matchesRole =
      filterRole === "ALL" || user.role === filterRole;

    return matchesSearch && matchesRole;
  });

  return (
    <DashboardLayout role={role}>

      <div className="card shadow-sm p-4">

        {/* HEADER */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h4 className="fw-bold mb-0">User Management</h4>

          <div className="text-muted">
            Total Users: <strong>{users.length}</strong>
          </div>
        </div>

        {/* SEARCH + FILTER */}
        <div className="row mb-4">

          <div className="col-md-6">
            <input
              type="text"
              className="form-control"
              placeholder="🔍 Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="col-md-3">
            <select
              className="form-select"
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
            >
              <option value="ALL">All Roles</option>
              <option value="SUPER_ADMIN">Super Admin</option>
              <option value="ADMIN">Admin</option>
              <option value="DOCTOR">Doctor</option>
              <option value="PATIENT">Patient</option>
            </select>
          </div>

        </div>

        {/* TABLE */}
        <div className="table-responsive">
          <table className="table table-hover align-middle">

            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center text-muted py-4">
                    No users found
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr key={user.userId}>
                    <td>{user.userId}</td>
                    <td className="fw-semibold">{user.fullName}</td>
                    <td>{user.email}</td>

                    <td>
                      <span className={`badge ${
                        user.role === "SUPER_ADMIN" ? "bg-danger" :
                        user.role === "ADMIN" ? "bg-primary" :
                        user.role === "DOCTOR" ? "bg-success" :
                        "bg-warning text-dark"
                      }`}>
                        {user.role}
                      </span>
                    </td>

                    <td>
                      <span className={`badge ${
                        user.isActive ? "bg-success" : "bg-secondary"
                      }`}>
                        {user.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>

                  </tr>
                ))
              )}
            </tbody>

          </table>
        </div>

      </div>

    </DashboardLayout>
  );
}