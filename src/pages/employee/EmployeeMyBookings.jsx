import React, { useEffect, useState } from "react";
import { getMyBookings, cancelBooking } from "../../api/employeeApi";

export default function EmployeeMyBookings() {
    const [list, setList] = useState([]);

    const load = async () => {
        const data = await getMyBookings();
        setList(data || []);
    };

    useEffect(() => { load(); }, []);

    return (
        <div className="card p-4 shadow-sm">
            <h6 className="fw-bold mb-3">My Bookings</h6>

            {list.length === 0 ? (
                <div className="text-muted">No bookings yet</div>
            ) : (
                <table className="table">
                    <thead>
                        <tr>
                            <th>Room</th>
                            <th>Time</th>
                            <th>Status</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {list.map(b => (
                            <tr key={b.requestId}>
                                <td>{b.roomCode}</td>
                                <td>
                                    {b.startTime?.slice(0, 16)} →
                                    {b.endTime?.slice(0, 16)}
                                </td>
                                <td>{b.status}</td>
                                <td>
                                    {b.status === "PENDING" && (
                                        <button
                                            className="btn btn-sm btn-danger"
                                            onClick={() => {
                                                cancelBooking(b.requestId);
                                                load();
                                            }}
                                        >
                                            Cancel
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}