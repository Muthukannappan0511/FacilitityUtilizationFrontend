import React, { useEffect, useMemo, useState } from "react";
import { getSuperUsageReport } from "../../api/superAdminApi";
import UtilizationPie from "../../components/UtilizationPie";

export default function SuperAdminReports() {
  /* -------------------- Date Filters -------------------- */
  const [from, setFrom] = useState(() => {
    const d = new Date(Date.now() - 6 * 86400000);
    return d.toISOString().slice(0, 10);
  });

  const [to, setTo] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );

  /* -------------------- State -------------------- */
  const [data, setData] = useState(null);
  const [selectedBranchId, setSelectedBranchId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  /* -------------------- Load Report -------------------- */
  const load = async (branchIdParam) => {
    setLoading(true);
    setErr("");

    try {
      const res = await getSuperUsageReport(from, to, branchIdParam);
      setData(res);
      setSelectedBranchId(
        res?.selectedBranch?.branchId ?? branchIdParam ?? null
      );
    } catch (e) {
      console.error(e);
      setErr("Failed to load report");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* -------------------- Derived Data -------------------- */
  const branches = data?.branches || [];
  const insights = data?.selectedBranch;

  // Adapt backend data → UtilizationPie format
  const pieRows = useMemo(() => {
    return branches.map((b) => ({
      spaceName: b.branchName,
      type: "BRANCH",
      utilization: b.percent,
    }));
  }, [branches]);

  /* -------------------- UI -------------------- */
  return (
    <div>
      {/* Filters */}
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

        <button
          className="btn btn-dark"
          onClick={() => load(selectedBranchId)}
          disabled={loading}
        >
          {loading ? "Loading..." : "Generate"}
        </button>

        {/* Branch Selector */}
        {branches.length > 0 && (
          <select
            className="form-select w-auto"
            value={selectedBranchId ?? ""}
            onChange={(e) => load(Number(e.target.value))}
          >
            {branches.map((b) => (
              <option key={b.branchId} value={b.branchId}>
                {b.branchName}
              </option>
            ))}
          </select>
        )}
      </div>

      {err && <div className="alert alert-danger">{err}</div>}
      {loading && <div className="text-muted">Loading report...</div>}

      {!loading && data && (
        <div className="row g-4">
          {/* Left: Pie Chart */}
          <div className="col-lg-7">
            <div className="card p-4 shadow-sm h-100">
              <h6 className="fw-bold mb-3">Branch Usage Share</h6>
              <UtilizationPie rows={pieRows} />
              <div className="text-muted small mt-2">
                Pie shows branch-wise usage-hours percentage for the selected date
                range.
              </div>
            </div>
          </div>

          {/* Right: Branch Insights */}
          <div className="col-lg-5">
            <div className="card p-4 shadow-sm h-100">
              <h6 className="fw-bold mb-3">Branch Insights</h6>

              <InfoBox label="Branch" value={insights?.branchName} />
              <InfoBox
                label="Peak Usage Time"
                value={insights?.peakUsageTime}
              />
              <InfoBox
                label="High Used Room"
                value={insights?.mostUsedRoom}
              />
              <InfoBox
                label="Under Utilized Room"
                value={insights?.leastUsedRoom}
              />

              <div className="row g-2">
                <MetricBox label="Log Count" value={insights?.logsCount ?? 0} />
                <MetricBox
                  label="Usage Hours"
                  value={insights?.usageHours ?? 0}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------- Small UI Helpers -------------------- */
function InfoBox({ label, value }) {
  return (
    <div className="p-3 bg-light rounded mb-3">
      <div className="text-muted small">{label}</div>
      <div className="fw-semibold">{value || "No Data"}</div>
    </div>
  );
}

function MetricBox({ label, value }) {
  return (
    <div className="col-6">
      <div className="p-3 bg-light rounded">
        <div className="text-muted small">{label}</div>
        <div className="fw-semibold">{value}</div>
      </div>
    </div>
  );
}