
import { useEffect, useMemo, useState } from "react";
import { getManagerLogs } from "../../api/managerApi";

export default function ManagerBookings() {
  const [logs, setLogs] = useState([]);

  // ✅ filters
  const [roomQuery, setRoomQuery] = useState("");   // text search: lab-01
  const [dateQuery, setDateQuery] = useState("");   // yyyy-mm-dd

  useEffect(() => {
    getManagerLogs().then(setLogs).catch(console.error);
  }, []);

  // ✅ filter logs first (before grouping)
  const filteredLogs = useMemo(() => {
    const rq = roomQuery.trim().toLowerCase();
    const dq = dateQuery.trim(); // yyyy-mm-dd

    return logs.filter((l) => {
      const roomOk =
        !rq ||
        (l.roomCode || "").toLowerCase().includes(rq);

      const logDate = (l.startTime || "").slice(0, 10); // "YYYY-MM-DD"
      const dateOk = !dq || logDate === dq;

      return roomOk && dateOk;
    });
  }, [logs, roomQuery, dateQuery]);

  // ✅ group filtered logs by room
  const grouped = useMemo(() => {
    return filteredLogs.reduce((acc, l) => {
      const room = l.roomCode || "UNKNOWN";
      if (!acc[room]) acc[room] = [];
      acc[room].push(l);
      return acc;
    }, {});
  }, [filteredLogs]);

  // ✅ sort rooms and rows for nice UI
  const roomKeys = useMemo(() => {
    return Object.keys(grouped).sort();
  }, [grouped]);

  const resetFilters = () => {
    setRoomQuery("");
    setDateQuery("");
  };

  return (
    <div>
      <div className="card p-3 shadow-sm mb-3 booking-filters">
        <div className="row g-2 align-items-end">
          <div className="col-12 col-md-5">
            <label className="form-label mb-1">Search Room</label>
            <input
              className="form-control"
              placeholder="Type room name (e.g., LAB-01)"
              value={roomQuery}
              onChange={(e) => setRoomQuery(e.target.value)}
            />
          </div>

          <div className="col-12 col-md-4">
            <label className="form-label mb-1">Filter by Date</label>
            <input
              type="date"
              className="form-control"
              value={dateQuery}
              onChange={(e) => setDateQuery(e.target.value)}
            />
          </div>

          <div className="col-12 col-md-3 d-flex gap-2">
            <button className="btn btn-outline-secondary w-100" onClick={resetFilters}>
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* ✅ Results */}
      {roomKeys.length === 0 ? (
        <div className="card p-4 text-center text-muted">
          No logs found for the selected filters.
        </div>
      ) : (
        roomKeys.map((room) => (
          <div className="card mb-4 p-4" key={room}>
            <div className="d-flex justify-content-between align-items-center mb-2">
              <h6 className="fw-bold mb-0">{room}</h6>
              <span className="text-muted small">
                {grouped[room].length} entries
              </span>
            </div>

            <div className="table-responsive">
              <table className="table mt-3 align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Date</th>
                    <th>Time Slot</th>
                  </tr>
                </thead>
                <tbody>
                  {grouped[room]
                    .slice()
                    .sort((a, b) => (a.startTime || "").localeCompare(b.startTime || ""))
                    .map((l, i) => (
                      <tr key={`${room}-${i}`}>
                        <td>{(l.startTime || "").slice(0, 10)}</td>
                        <td>
                          {(l.startTime || "").slice(11, 16)} - {(l.endTime || "").slice(11, 16)}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
