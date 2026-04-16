import React, { useEffect, useState } from "react";
import { getSuperBranches, getSuperUsers, getSuperDashboard } from "../../api/superAdminApi";

function StatCard({ icon, label, value }) {
  return (
    <div className="card p-3 shadow-sm">
      <div className="d-flex align-items-center gap-3">
        <i className={`bi ${icon}`} style={{ fontSize: 22 }}></i>
        <div>
          <div style={{ fontSize: 22, fontWeight: 700 }}>{value}</div>
          <div className="text-muted" style={{ fontSize: 12 }}>{label}</div>
        </div>
      </div>
    </div>
  );
}

export default function SuperAdminDashboard() {
  const [branches, setBranches] = useState([]);
  const [usersCount, setUsersCount] = useState(0);
  const [roomsCount, setRoomsCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      // 1) Branch list for table + count
      const b = await getSuperBranches();
      setBranches(Array.isArray(b) ? b : []);

      // 2) Users count
      const u = await getSuperUsers();
      setUsersCount(Array.isArray(u) ? u.length : 0);

      // 3) Rooms count from dashboard summary
      const dash = await getSuperDashboard();

      // ✅ If backend returns SuperAdminDashboardDto:
      // { totalBranches, totalUsers, totalRooms }
      // fallback keys included to avoid breaking if response differs
      const rc =
        dash?.totalRooms ??
        dash?.roomsCount ??
        dash?.total_rooms ??
        dash?.roomCount ??
        0;

      setRoomsCount(Number(rc) || 0);
    } catch (e) {
      console.error("SuperAdminDashboard load error:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="sa-dashboard">
      <div className="row g-4">
        <div className="col-md-4">
          <StatCard icon="bi-diagram-3" label="Total Branches" value={branches.length} />
        </div>

        <div className="col-md-4">
          <StatCard icon="bi-people" label="Total Users" value={usersCount} />
        </div>

        <div className="col-md-4">
          <StatCard icon="bi-building" label="Total Rooms" value={roomsCount} />
        </div>
      </div>

      <div className="card mt-4 p-4 shadow-sm">
        <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
          <h6 className="fw-bold mb-0">Branch List</h6>
          <button className="btn btn-outline-secondary btn-sm" onClick={load} disabled={loading}>
            {loading ? "Refreshing..." : "Refresh"}
          </button>
        </div>

        {loading ? (
          <div className="text-muted">Loading...</div>
        ) : (
          <div className="table-responsive">
            <table className="table align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Branch ID</th>
                  <th>Branch Name</th>
                </tr>
              </thead>
              <tbody>
                {branches.length === 0 ? (
                  <tr>
                    <td colSpan="2" className="text-center text-muted py-4">
                      No branches found
                    </td>
                  </tr>
                ) : (
                  branches.map((b) => (
                    <tr key={b.branchId}>
                      <td>{b.branchId}</td>
                      <td>{b.branchName}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
