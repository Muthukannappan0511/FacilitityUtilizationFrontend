import React, { useEffect, useState } from "react";
import "../../styles/managerDashboard.css";
import StatCard from "../../components/StateCard";
import UtilizationChart from "../../components/UtilizationChart";
import {
    getManagerDashboard,
    getManagerRooms,
} from "../../api/managerApi";
import "../../styles/managerPro.css"
export default function ManagerDashboard() {
    const [summary, setSummary] = useState({
        roomsCount: 0,
        logsCount: 0,
        usageHours: 0,
        peakTime: "--",
    });
    const [chart, setChart] = useState({
        labels: [],
        values: [],
    });
    const [rooms, setRooms] = useState([]);
    const [roomId, setRoomId] = useState(null);
    useEffect(() => {
        loadRooms();
    }, []);
    useEffect(() => {
        if (roomId !== null) {
            loadDashboard();
        }
    }, [roomId]);
    const loadRooms = async () => {
        try {
            const data = await getManagerRooms();
            setRooms(data);

            if (data.length > 0) {
                setRoomId(data[0].roomId); // default room
            }
        } catch (err) {
            console.error("Failed to load rooms", err);
        }
    };
    const loadDashboard = async () => {
        try {
            const to = new Date().toISOString().slice(0, 10);
            const from = new Date(
                Date.now() - 6 * 24 * 60 * 60 * 1000
            )
                .toISOString()
                .slice(0, 10);

            const res = await getManagerDashboard(from, to, roomId);

            console.log("MANAGER DASHBOARD RESPONSE:", res);

            if (res && res.summary && res.chart) {
                setSummary(res.summary);
                setChart(res.chart);
            }
        } catch (err) {
            console.error("Failed to load manager dashboard", err);
        }
    };

    return (
        <div className="manager-dashboard">
            {/* Summary cards */}
            <div className="row g-4">
                <div className="col-md-3">
                    <div className="card stat-card">
                        <StatCard icon="bi-building" value={summary.roomsCount} label="Total Spaces" />
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card stat-card">
                        <StatCard icon="bi-calendar-check" value={summary.logsCount} label="Total Bookings" />
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card stat-card">
                        <StatCard icon="bi-clock" value={summary.usageHours} label="Usage Hours" />
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card stat-card">
                        <StatCard icon="bi-graph-up" value={summary.peakTime} label="Peak Time" />
                    </div>
                </div>
            </div>

            {/* Chart card */}
            <div className="card mt-4 p-4 shadow-sm chart-card">
                <div className="chart-header">
                    <h6 className="chart-title">Space Utilization</h6>

                    {/* <select
          className="form-select chart-select"
          value={roomId ?? ""}
          onChange={(e) => setRoomId(Number(e.target.value))}
        >
          {rooms.map((r) => (
            <option key={r.roomId} value={r.roomId}>
              {r.roomCode}
            </option>
          ))}
        </select> */}
                    <select
                        className="form-select form-select-sm ms-auto"
                        style={{ width: "170px" }}
                        value={roomId ?? ""}
                        onChange={(e) => setRoomId(Number(e.target.value))}
                    >
                        {rooms.map((r) => (
                            <option key={r.roomId} value={r.roomId}>
                                {r.roomCode}
                            </option>
                        ))}
                    </select>


                </div>

                <div className="chart-body">
                    <UtilizationChart data={chart} />
                </div>
            </div>
        </div>
    );
}