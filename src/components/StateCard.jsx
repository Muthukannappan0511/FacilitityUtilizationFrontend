import React from "react";

export default function StatCard({ icon, value, label, accent }) {
  return (
    <div className="ba-panel d-flex align-items-center justify-content-between">
      <div className="d-flex align-items-center gap-3">
        <div
          className="rounded-3 d-flex align-items-center justify-content-center"
          style={{ width: 42, height: 42, background: accent }}
        >
          <i className={`bi ${icon}`} style={{ fontSize: 18 }}></i>
        </div>
        <div>
          <div style={{ fontSize: 26, fontWeight: 700 }}>{value}</div>
          <div style={{ color: "#8a8f98", fontSize: 13 }}>{label}</div>
        </div>
      </div>
    </div>
  );
}