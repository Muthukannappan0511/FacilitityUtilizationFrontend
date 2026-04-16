import React, { useEffect, useState } from "react";
import {
  approveBooking,
  getPendingBookings,
  rejectBooking
} from "../../api/branchAdminApi";

export default function BranchAdminBookings() {
  const [pending, setPending] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const data = await getPendingBookings();
      setPending(Array.isArray(data) ? data : []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const approve = async (id) => {
    await approveBooking(id, "Approved");
    load();
  };

  const reject = async (id) => {
    await rejectBooking(id, "Rejected");
    load();
  };

  return (
    <div className="card p-4 shadow-sm">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
        <h6 className="fw-bold mb-0">
          Bookings (Pending Requests)
        </h6>

        <button
          className="btn btn-outline-secondary btn-sm"
          onClick={load}
        >
          Refresh
        </button>
      </div>

      {loading ? (
        <div className="text-muted">
          Loading pending requests...
        </div>
      ) : pending.length === 0 ? (
        <div className="text-muted">
          No pending requests.
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>Employee</th>
                <th>Room</th>
                <th>Start</th>
                <th>End</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>

            <tbody>
              {pending.map((b) => (
                <tr key={b.requestId}>
                  <td>{b.employee?.email || "-"}</td>
                  <td>{b.room?.roomCode || "-"}</td>
                  <td>
                    {String(b.startTime)
                      .replace("T", " ")
                      .slice(0, 16)}
                  </td>
                  <td>
                    {String(b.endTime)
                      .replace("T", " ")
                      .slice(0, 16)}
                  </td>
                  <td className="text-end">
                    <button
                      className="btn btn-sm btn-success me-2"
                      onClick={() => approve(b.requestId)}
                    >
                      Approve
                    </button>

                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => reject(b.requestId)}
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
