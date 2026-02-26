import { useEffect, useState } from "react";
import API from "../../api/api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend
} from "recharts";

export default function SuperAdminDashboard() {

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await API.get("/super-admin/dashboard-stats");
      setStats(res.data.data);
    } catch (err) {
      console.error("Dashboard error:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center p-5">
        <div className="spinner-border text-primary"></div>
      </div>
    );
  }

  if (!stats) return null;

  const chartData = [
    { name: "Doctors", value: stats.totalDoctors },
    { name: "Patients", value: stats.totalPatients },
    {
      name: "Admins",
      value:
        stats.totalUsers -
        stats.totalDoctors -
        stats.totalPatients
    }
  ];

  const COLORS = ["#0d6efd", "#198754", "#ffc107"];

  return (
    <div className="container-fluid px-4">

      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap">
        <h3 className="fw-bold mb-2">Super Admin Dashboard</h3>
        <button className="btn btn-outline-primary btn-sm" onClick={fetchStats}>
          🔄 Refresh
        </button>
      </div>

      {/* ================= STAT CARDS ================= */}
      <div className="row g-4 mb-4">

        <DashboardCard title="Total Users" value={stats.totalUsers} color="dark" />
        <DashboardCard title="Doctors" value={stats.totalDoctors} color="primary" />
        <DashboardCard title="Patients" value={stats.totalPatients} color="success" />
        <DashboardCard title="Appointments" value={stats.totalAppointments} color="warning" />
        <DashboardCard title="Revenue" value={`₹ ${stats.totalRevenue}`} color="danger" />

      </div>

      {/* ================= CHART SECTION ================= */}
      <div className="row g-4">

        <div className="col-lg-6 col-12">
          <div className="card shadow-sm p-4 h-100">
            <h5 className="mb-3">User Distribution</h5>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#0d6efd" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="col-lg-6 col-12">
          <div className="card shadow-sm p-4 h-100">
            <h5 className="mb-3">Role Breakdown</h5>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                  label
                >
                  {chartData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* ================= PAGINATION DEMO SECTION ================= */}
      {/* <div className="card shadow-sm p-4 mt-4">
        <h5 className="mb-3">System Logs (Pagination Example)</h5>

        <ul className="list-group">
          {Array.from({ length: 20 }).slice(
            (currentPage - 1) * itemsPerPage,
            currentPage * itemsPerPage
          ).map((_, index) => (
            <li key={index} className="list-group-item">
              Log Entry #{(currentPage - 1) * itemsPerPage + index + 1}
            </li>
          ))}
        </ul>

        <Pagination
          totalItems={20}
          itemsPerPage={itemsPerPage}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      </div> */}

    </div>
  );
}

/* ================= STAT CARD ================= */
function DashboardCard({ title, value, color }) {
  return (
    <div className="col-xl col-lg-4 col-md-6 col-sm-6 col-12">
      <div className={`card bg-${color} text-white shadow-sm h-100 border-0`}>
        <div className="card-body text-center">
          <h4 className="fw-bold">{value}</h4>
          <p className="mb-0">{title}</p>
        </div>
      </div>
    </div>
  );
}

/* ================= PAGINATION ================= */
function Pagination({ totalItems, itemsPerPage, currentPage, setCurrentPage }) {

  const totalPages = Math.ceil(totalItems / itemsPerPage);

  return (
    <div className="d-flex justify-content-center mt-3">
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