import React, { useEffect, useMemo, useState } from "react";
import { getRooms } from "../../api/branchAdminApi";

/* =========================
   Helpers
========================= */

function toHHMM(v) {
  if (!v) return "";
  // Supports "09:00:00" or "09:00"
  return String(v).slice(0, 5);
}

function isOpenNow(room) {
  const fromStr = toHHMM(room.availableFrom);
  const toStr = toHHMM(room.availableTo);

  // If availability not set, treat as open
  if (!fromStr || !toStr) return true;

  const now = new Date();
  const nowMin = now.getHours() * 60 + now.getMinutes();

  const [fh, fm] = fromStr.split(":").map(Number);
  const [th, tm] = toStr.split(":").map(Number);

  const fromMin = fh * 60 + fm;
  const toMin = th * 60 + tm;

  // Normal window: 09:00 → 18:00
  if (fromMin < toMin) {
    return nowMin >= fromMin && nowMin <= toMin;
  }

  // Overnight window: 18:00 → 06:00
  return nowMin >= fromMin || nowMin <= toMin;
}

/* =========================
   Component
========================= */

export default function BranchAdminAvailableSpaces() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [q, setQ] = useState("");
  const [type, setType] = useState("");
  const [openNowOnly, setOpenNowOnly] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await getRooms();
      setRooms(Array.isArray(data) ? data : []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();

    return rooms.filter((r) => {
      const codeOk =
        !query ||
        (r.roomCode || "").toLowerCase().includes(query);

      const typeOk = !type || r.roomType === type;
      const openOk = !openNowOnly || isOpenNow(r);

      return codeOk && typeOk && openOk;
    });
  }, [rooms, q, type, openNowOnly]);

  return (
    <div className="card p-4 shadow-sm ">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
        <h6 className="fw-bold mb-0">Available Spaces</h6>
        <button
          className="btn btn-outline-secondary btn-sm"
          onClick={load}
        >
          Refresh
        </button>
      </div>

      {/* Filters */}
      <div className="row g-2 mb-3">
        <div className="col-md-5">
          <input
            className="form-control"
            placeholder="Search by Room Code..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>

        <div className="col-md-4">
          <select
            className="form-select"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="">All Types</option>
            <option value="LAB">LAB</option>
            <option value="CLASSROOM">CLASSROOM</option>
            <option value="MEETING_ROOM">MEETING_ROOM</option>
            <option value="COMMON_AREA">COMMON_AREA</option>
            <option value="OTHER">OTHER</option>
          </select>
        </div>

        {/* Open Now */}
        <div className="col-md-3 d-flex align-items-center gap-2">
          <input
            type="checkbox"
            checked={openNowOnly}
            onChange={(e) =>
              setOpenNowOnly(e.target.checked)
            }
          />
          <span className="fw-semibold">Open Now</span>
        </div>
      </div>

      {loading ? (
        <div className="text-muted">Loading rooms...</div>
      ) : (
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>Room</th>
                <th>Type</th>
                <th>Capacity</th>
                <th>Availability</th>
                <th>Facilities</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center text-muted py-4"
                  >
                    No rooms found
                  </td>
                </tr>
              ) : (
                filtered.map((r) => {
                  const open = isOpenNow(r);

                  return (
                    <tr key={r.roomId}>
                      <td className="fw-semibold">
                        {r.roomCode}
                      </td>
                      <td>{r.roomType}</td>
                      <td>{r.capacity}</td>
                      <td>
                        {toHHMM(r.availableFrom)} -{" "}
                        {toHHMM(r.availableTo)}
                      </td>
                      <td>{r.facilities || "-"}</td>
                      <td>
                        {open ? (
                          <span className="badge bg-success">
                            Open Now
                          </span>
                        ) : (
                          <span className="badge bg-danger">
                            Closed Now
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
