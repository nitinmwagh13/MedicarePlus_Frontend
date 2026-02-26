

// import { useEffect, useState } from "react";
// import API from "../../api/api";
// import DashboardLayout from "../../layout/DashboardLayout";

// export default function UserManagement() {

//   const role = localStorage.getItem("role");
//   const [users, setUsers] = useState([]);
//   const [search, setSearch] = useState("");
//   const [filterRole, setFilterRole] = useState("ALL");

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

//   // ===== FILTER LOGIC =====
//   const filteredUsers = users.filter((user) => {
//     const matchesSearch =
//       user.fullName.toLowerCase().includes(search.toLowerCase()) ||
//       user.email.toLowerCase().includes(search.toLowerCase());

//     const matchesRole =
//       filterRole === "ALL" || user.role === filterRole;

//     return matchesSearch && matchesRole;
//   });

//   return (
//     <DashboardLayout role={role}>

//       <div className="card shadow-sm p-4">

//         {/* HEADER */}
//         <div className="d-flex justify-content-between align-items-center mb-4">
//           <h4 className="fw-bold mb-0">User Management</h4>

//           <div className="text-muted">
//             Total Users: <strong>{users.length}</strong>
//           </div>
//         </div>

//         {/* SEARCH + FILTER */}
//         <div className="row mb-4">

//           <div className="col-md-6">
//             <input
//               type="text"
//               className="form-control"
//               placeholder="🔍 Search by name or email..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//             />
//           </div>

//           <div className="col-md-3">
//             <select
//               className="form-select"
//               value={filterRole}
//               onChange={(e) => setFilterRole(e.target.value)}
//             >
//               <option value="ALL">All Roles</option>
//               <option value="SUPER_ADMIN">Super Admin</option>
//               <option value="ADMIN">Admin</option>
//               <option value="DOCTOR">Doctor</option>
//               <option value="PATIENT">Patient</option>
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
//               </tr>
//             </thead>

//             <tbody>
//               {filteredUsers.length === 0 ? (
//                 <tr>
//                   <td colSpan="5" className="text-center text-muted py-4">
//                     No users found
//                   </td>
//                 </tr>
//               ) : (
//                 filteredUsers.map((user) => (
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

//                   </tr>
//                 ))
//               )}
//             </tbody>

//           </table>
//         </div>

//       </div>

//     </DashboardLayout>
//   );
// }
import { useEffect, useState, useMemo } from "react";
import API from "../../api/api";
import DashboardLayout from "../../layout/DashboardLayout";

export default function UserManagement() {

  const role = localStorage.getItem("role");

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [filterRole, setFilterRole] = useState("ALL");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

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

  // ===== FILTERED USERS =====
  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        user.fullName.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase());

      const matchesRole =
        filterRole === "ALL" || user.role === filterRole;

      return matchesSearch && matchesRole;
    });
  }, [users, search, filterRole]);

  // ===== PAGINATION LOGIC =====
  const totalPages = Math.ceil(filteredUsers.length / pageSize);

  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const changeStatus = async (userId, status) => {
    try {
      await API.put(`/super-admin/users/${userId}/status?active=${!status}`);
      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <DashboardLayout role={role}>

      <div className="card shadow-sm border-0 p-4">

        {/* HEADER */}
        <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
          <h4 className="fw-bold mb-2">User Management</h4>
          <div className="text-muted">
            Total: <strong>{filteredUsers.length}</strong>
          </div>
        </div>

        {/* SEARCH + FILTER + PAGE SIZE */}
        <div className="row g-3 mb-4">

          <div className="col-lg-4 col-md-6 col-12">
            <input
              type="text"
              className="form-control"
              placeholder="🔍 Search name or email..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          <div className="col-lg-3 col-md-6 col-12">
            <select
              className="form-select"
              value={filterRole}
              onChange={(e) => {
                setFilterRole(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="ALL">All Roles</option>
              <option value="SUPER_ADMIN">Super Admin</option>
              <option value="ADMIN">Admin</option>
              <option value="DOCTOR">Doctor</option>
              <option value="PATIENT">Patient</option>
            </select>
          </div>

          <div className="col-lg-2 col-md-6 col-12">
            <select
              className="form-select"
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setCurrentPage(1);
              }}
            >
              <option value={5}>5 / page</option>
              <option value={10}>10 / page</option>
              <option value={20}>20 / page</option>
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
                <th className="text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {paginatedUsers.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center text-muted py-4">
                    No users found
                  </td>
                </tr>
              ) : (
                paginatedUsers.map((user) => (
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

                    <td className="text-center">
                      <button
                        className={`btn btn-sm ${
                          user.isActive ? "btn-outline-danger" : "btn-outline-success"
                        }`}
                        onClick={() => changeStatus(user.userId, user.isActive)}
                      >
                        {user.isActive ? "Deactivate" : "Activate"}
                      </button>
                    </td>

                  </tr>
                ))
              )}
            </tbody>

          </table>
        </div>

        {/* PAGINATION */}
        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />

      </div>

    </DashboardLayout>
  );
}

/* ================= PAGINATION COMPONENT ================= */
function Pagination({ totalPages, currentPage, setCurrentPage }) {

  if (totalPages <= 1) return null;

  return (
    <div className="d-flex justify-content-center mt-4">
      <nav>
        <ul className="pagination pagination-sm">

          <li className={`page-item ${currentPage === 1 && "disabled"}`}>
            <button
              className="page-link"
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              Prev
            </button>
          </li>

          {[...Array(totalPages)].map((_, index) => (
            <li
              key={index}
              className={`page-item ${currentPage === index + 1 && "active"}`}
            >
              <button
                className="page-link"
                onClick={() => setCurrentPage(index + 1)}
              >
                {index + 1}
              </button>
            </li>
          ))}

          <li className={`page-item ${currentPage === totalPages && "disabled"}`}>
            <button
              className="page-link"
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              Next
            </button>
          </li>

        </ul>
      </nav>
    </div>
  );
}