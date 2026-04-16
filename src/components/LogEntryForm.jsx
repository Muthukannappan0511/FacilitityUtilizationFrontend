import React, { useEffect, useState } from "react";
import { createLog, getRooms } from "../api/branchAdminApi";

export default function LogEntryForm({ onLogged }) {
  const [rooms, setRooms] = useState([]);
  const [msg, setMsg] = useState("");

  const [form, setForm] = useState({
    roomId: "",
    startTime: "",
    endTime: "",
    occupancyCount: "",
    notes: ""
  });

  useEffect(() => {
    (async () => {
      const data = await getRooms();
      setRooms(data);
      if (data?.length) setForm((f) => ({ ...f, roomId: data[0].roomId }));
    })();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      await createLog({
        roomId: Number(form.roomId),
        startTime: form.startTime,
        endTime: form.endTime,
        occupancyCount: form.occupancyCount === "" ? null : Number(form.occupancyCount),
        notes: form.notes
      });
      setMsg("Log saved successfully");
      onLogged?.();
    } catch (err) {
      setMsg(err?.response?.data?.message || "Failed to save log");
    }
  };

  return (
    <div className="ba-panel">
      <h6 className="fw-bold mb-3">Enter Logs (Book Space)</h6>

      {msg && <div className="alert alert-info py-2">{msg}</div>}

      <form onSubmit={submit} className="row g-3">
        <div className="col-12">
          <label className="form-label fw-semibold">Select Space</label>
          <select className="form-select" value={form.roomId}
                  onChange={(e)=>setForm({...form, roomId:e.target.value})}>
            {rooms.map(r => (
              <option key={r.roomId} value={r.roomId}>
                {r.roomCode} ({r.roomType})
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-6">
          <label className="form-label fw-semibold">Start Time</label>
          <input type="datetime-local" className="form-control"
                 value={form.startTime}
                 onChange={(e)=>setForm({...form, startTime:e.target.value})}
                 required />
        </div>

        <div className="col-md-6">
          <label className="form-label fw-semibold">End Time</label>
          <input type="datetime-local" className="form-control"
                 value={form.endTime}
                 onChange={(e)=>setForm({...form, endTime:e.target.value})}
                 required />
        </div>

        <div className="col-md-6">
          <label className="form-label fw-semibold">Occupancy</label>
          <input type="number" min="0" className="form-control"
                 value={form.occupancyCount}
                 onChange={(e)=>setForm({...form, occupancyCount:e.target.value})}
                 placeholder="Optional" />
        </div>

        <div className="col-md-6">
          <label className="form-label fw-semibold">Notes</label>
          <input className="form-control"
                 value={form.notes}
                 onChange={(e)=>setForm({...form, notes:e.target.value})}
                 placeholder="Optional" />
        </div>

        <div className="col-12">
          <button className="btn btn-dark w-100 ba-btn-dark">Confirm Log Entry</button>
        </div>
      </form>
    </div>
  );
}