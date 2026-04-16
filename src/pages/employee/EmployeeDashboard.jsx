
import React, { useState } from "react";

import { suggestRooms, createBooking } from "../../api/employeeApi";


export default function EmployeeDashboard() {
    const [form, setForm] = useState({
        branchId: 1001, // DB uses 1001 / 1002
        date: "",
        startTime: "",
        endTime: "",
        capacity: 1,
        facilities: ""
    });


    const [rooms, setRooms] = useState([]);
    const [msg, setMsg] = useState("");
    const [loading, setLoading] = useState(false);

    const search = async () => {
        setMsg("");
        setRooms([]);

        if (!form.branchId) {
            setMsg("Branch is required");
            return;
        }

        if (!form.date || !form.startTime || !form.endTime) {
            setMsg("Date and time are required");
            return;
        }

        if (form.startTime >= form.endTime) {
            setMsg("Start time must be before End time");
            return;
        }

        try {
            setLoading(true);

            const data = await suggestRooms({
                branchId: Number(form.branchId),
                date: form.date,
                start: form.startTime,
                end: form.endTime,
                capacity: Number(form.capacity) || 1,
                facilities: form.facilities?.trim() || null
            });

            setRooms(Array.isArray(data) ? data : []);

            if (!data || data.length === 0) {
                setMsg("No rooms available");
            }
        } catch (e) {
            console.error(e);
            setMsg(e?.response?.data?.message || "Failed to load rooms");
        } finally {
            setLoading(false);
        }
    };

    const book = async (roomId) => {
        setMsg("");

        try {
            await createBooking({
                branchId: Number(form.branchId),
                roomId,
                date: form.date,
                startTime: form.startTime,
                endTime: form.endTime,
                note: "Employee booking"
            });

            setMsg("Booking requested successfully");
            search();
        } catch (e) {
            console.error(e);
            setMsg(e?.response?.data?.message || "Room already booked");
        }
    };

    return (
        <div className="card p-4 shadow-sm">
            <h6 className="fw-bold mb-3">Room Suggestions</h6>

            {msg && (
                <div className="alert alert-info py-2">
                    {msg}
                </div>
            )}

            <div className="row g-2 mb-3">
                {/* Branch ID */}
                <div className="col-md-2">
                    <input
                        type="number"
                        className="form-control"
                        placeholder="Branch ID"
                        value={form.branchId}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                branchId: Number(e.target.value)
                            })
                        }
                    />
                    <div className="text-muted small mt-1">
                        Use 1001 / 1002
                    </div>
                </div>

                {/* Date */}
                <div className="col-md-3">
                    <input
                        type="date"
                        className="form-control"
                        value={form.date}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                date: e.target.value
                            })
                        }
                    />
                </div>

                {/* Start Time */}
                <div className="col-md-2">
                    <input
                        type="time"
                        className="form-control"
                        value={form.startTime}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                startTime: e.target.value
                            })
                        }
                    />
                </div>

                {/* End Time */}
                <div className="col-md-2">
                    <input
                        type="time"
                        className="form-control"
                        value={form.endTime}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                endTime: e.target.value
                            })
                        }
                    />
                </div>

                {/* Capacity */}
                <div className="col-md-1">
                    <input
                        type="number"
                        min="1"
                        className="form-control"
                        placeholder="Cap"
                        value={form.capacity}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                capacity: Number(e.target.value)
                            })
                        }
                    />
                </div>

                {/* Facilities */}
                <div className="col-md-2">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Facilities (AC, Projector)"
                        value={form.facilities}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                facilities: e.target.value
                            })
                        }
                    />
                </div>
            </div>

            <button
                className="btn btn-dark mb-3"
                onClick={search}
                disabled={loading}
            >
                {loading ? "Searching..." : "Search Rooms"}
            </button>

            {rooms.length === 0 ? (
                <div className="text-muted">
                    No rooms available
                </div>
            ) : (
                <div className="table-responsive">
                    <table className="table align-middle">
                        <thead className="table-light">
                            <tr>
                                <th>Room</th>
                                <th>Type</th>
                                <th>Capacity</th>
                                <th>Facilities</th>
                                <th className="text-end"></th>
                            </tr>
                        </thead>

                        <tbody>
                            {rooms.map((r) => (
                                <tr key={r.roomId}>
                                    <td className="fw-semibold">
                                        {r.roomCode}
                                    </td>
                                    <td>{r.roomType}</td>
                                    <td>{r.capacity}</td>
                                    <td>{r.facilities || "-"}</td>
                                    <td className="text-end">
                                        <button
                                            className="btn btn-sm btn-success"
                                            onClick={() => book(r.roomId)}
                                        >
                                            Book
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}