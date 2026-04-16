import React, { useEffect, useState } from "react";
import LogsTable from "../../components/LogsTable";
import { getMyLogs } from "../../api/branchAdminApi";

export default function BranchAdminMyLogs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadLogs = async () => {
      try {
        const data = await getMyLogs();

        console.log("LOGS FROM BACKEND:", data); // ✅ DEBUG

        const mapped = data.map((l) => {
          const start = new Date(l.startTime);
          const end = new Date(l.endTime);

          return {
            logId: l.logId,
            roomCode: l.roomCode,
            startIso: start.toISOString(),
            date: start.toISOString().split("T")[0],
            timeRange: `${start.toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })} - ${end.toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}`,
            occupancy: l.occupancy,
          };
        });

        setLogs(mapped);
      } catch (err) {
        console.error("Failed to load logs", err);
      } finally {
        setLoading(false);
      }
    };

    loadLogs();
  }, []);

  const now = new Date();

  const upcoming = logs.filter(
    (l) => new Date(l.startIso) > now
  );

  const past = logs.filter(
    (l) => new Date(l.startIso) <= now
  );

  if (loading) {
    return (
      <div className="text-muted text-center py-5">
        Loading logs...
      </div>
    );
  }

  return (
    <div className="container-fluid">
      <div className="row g-4">

        {/* ✅ Upcoming Logs */}
        <div className="col-12">
          <LogsTable title="Upcoming Logs" logs={upcoming} />
        </div>

        {/* ✅ Past Logs */}
        <div className="col-12">
          <LogsTable title="Past Logs" logs={past} />
        </div>

      </div>
    </div>
  );
}