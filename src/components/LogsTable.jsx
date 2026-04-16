import React from "react";

export default function LogsTable({ title, logs }) {
  return (
    <div className="ba-panel">
      <h6 className="fw-bold mb-3">{title}</h6>

      {logs.length === 0 ? (
        <div className="text-center text-muted py-5">
          <i className="bi bi-calendar2-check" style={{ fontSize: 28 }}></i>
          <div className="mt-2">No logs found. Create a log to get started.</div>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table align-middle">
            <thead className="table-light">
              <tr>
                <th>Room</th>
                <th>Date</th>
                <th>Time</th>
                <th>Occupancy</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((l) => (
                <tr key={l.logId}>
                  <td className="fw-semibold">{l.roomCode}</td>
                  <td>{l.date}</td>
                  <td>{l.timeRange}</td>
                  <td>{l.occupancy ?? "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}