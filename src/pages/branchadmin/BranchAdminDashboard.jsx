import React, { useEffect, useState } from "react";

import StatCard from "../../components/StateCard";
import RoomCreateForm from "../../components/RoomCreateForm";

import { getRooms, getBranchSummary } from "../../api/branchAdminApi";

export default function BranchAdminDashboard() {
  const [membersCount, setMembersCount] = useState(0);
  const [logsCount, setLogsCount] = useState(0);
  const [roomsCount, setRoomsCount] = useState(0);

  const load = async () => {
    try {
      // ✅ Summary counts
      const summary = await getBranchSummary();

      setMembersCount(summary.membersCount);
      setLogsCount(summary.logsCount);
      setRoomsCount(summary.roomsCount);

      // ✅ Optional: room count via rooms API
      // const rooms = await getRooms();
      // setRoomsCount(rooms.length);
    } catch (err) {
      console.error("Failed to load dashboard summary", err);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="row g-3">

      {/* ✅ Branch Members */}
      <div className="col-md-4">
        <StatCard
          icon="bi-people"
          value={membersCount}
          label="Branch Members"
          accent="#eef6ff"
        />
      </div>

      {/* ✅ Logs Count */}
      <div className="col-md-4">
        <StatCard
          icon="bi-clock-history"
          value={logsCount}
          label="Logs Count"
          accent="#fff2e8"
        />
      </div>

      {/* ✅ Rooms Count */}
      <div className="col-md-4">
        <StatCard
          icon="bi-building"
          value={roomsCount}
          label="Rooms Count"
          accent="#ecfff5"
        />
      </div>

      {/* ✅ Room Creation Form */}
      <div className="col-12">
        <RoomCreateForm onCreated={load} />
      </div>

    </div>
  );
}
