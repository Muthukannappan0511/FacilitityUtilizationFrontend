
import React, { useEffect, useState } from "react";
import { getManagerReport, downloadManagerReportXlsx } from "../../api/managerApi";
import UtilizationPie from "../../components/UtilizationPie";

export default function ManagerReports() {
  const [from, setFrom] = useState(() => {
    const d = new Date(Date.now() - 6 * 86400000);
    return d.toISOString().slice(0, 10);
  });

  const [to, setTo] = useState(() => new Date().toISOString().slice(0, 10));

  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const loadReport = async () => {
    setLoading(true);
    setErr("");
    try {
      const data = await getManagerReport(from, to);
      setReport(data);
    } catch (e) {
      console.error(e);
      setErr("Failed to load report");
    } finally {
      setLoading(false);
    }
  };

  const downloadExcel = async () => {
    try {
      setErr("");
      const blobData = await downloadManagerReportXlsx(from, to);

      const fileName = `manager_report_${from}_to_${to}.xlsx`;
      const url = window.URL.createObjectURL(new Blob([blobData]));

      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();

      window.URL.revokeObjectURL(url);
    } catch (e) {
      console.error(e);
      setErr("Failed to download Excel report");
    }
  };

  useEffect(() => {
    loadReport();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      {/* Filter row */}
      <div className="d-flex gap-2 align-items-end mb-3 flex-wrap">
        <div>
          <label className="form-label mb-1">From</label>
          <input
            type="date"
            className="form-control"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          />
        </div>

        <div>
          <label className="form-label mb-1">To</label>
          <input
            type="date"
            className="form-control"
            value={to}
            onChange={(e) => setTo(e.target.value)}
          />
        </div>

        <button className="btn btn-dark" onClick={loadReport} disabled={loading}>
          {loading ? "Generating..." : "Generate"}
        </button>

        {/* ✅ Download button on right side */}
        {!loading && report && (
          <button className="btn btn-outline-primary" onClick={downloadExcel}>
            Download Excel
          </button>
        )}
      </div>

      {err && <div className="alert alert-danger">{err}</div>}

      {loading && <div className="text-muted">Loading report...</div>}

      {!loading && report && (
        <div className="row g-4">
          {/* Left: Pie chart */}
          <div className="col-lg-7">
            <div className="card p-4 shadow-sm h-100">
              <h6 className="fw-bold mb-3">Space Utilization</h6>

              <UtilizationPie rows={report.rows || []} />

              <div className="text-muted small mt-2">
                Pie shows <b>Most Used Room</b> vs <b>Others</b> (based on utilization % in selected period).
              </div>
            </div>
          </div>

          {/* Right: Key Insights */}
          <div className="col-lg-5">
            <div className="card p-4 shadow-sm h-100">
              <h6 className="fw-bold mb-3">Key Insights</h6>

              <div className="p-3 bg-light rounded mb-3">
                <div className="text-muted small">Most Used Space</div>
                <div className="fw-semibold">
                  {report.insights?.mostUsedSpace || "No Data"}
                </div>
              </div>

              <div className="p-3 bg-light rounded mb-3">
                <div className="text-muted small">Least Used Space</div>
                <div className="fw-semibold">
                  {report.insights?.leastUsedSpace || "No Data"}
                </div>
              </div>

              <div className="p-3 bg-light rounded">
                <div className="text-muted small">Peak Usage Time</div>
                <div className="fw-semibold">
                  {report.insights?.peakUsageTime || "No Data"}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}