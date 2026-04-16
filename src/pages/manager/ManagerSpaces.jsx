import React, { useEffect, useState } from "react";
import { getManagerRooms } from "../../api/managerApi";

export default function ManagerSpaces() {

  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadRooms();
  }, []);

  const loadRooms = async () => {
    try {
      const data = await getManagerRooms();
      setRooms(data);
    } catch (err) {
      console.error("Failed to load rooms", err);
      setError("Unable to load spaces");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card p-4 shadow-sm">

      <h5 className="mb-3">Manage Spaces</h5>

      {loading && <div>Loading spaces...</div>}

      {error && <div className="text-danger">{error}</div>}

      {!loading && !error && (
        <table className="table align-middle">
          <thead>
            <tr>
              <th>Space Name</th>
              <th>Type</th>
              <th>Capacity</th>
            </tr>
          </thead>

          <tbody>
            {rooms.length === 0 ? (
              <tr>
                <td colSpan="3" className="text-center text-muted">
                  No spaces found
                </td>
              </tr>
            ) : (
              rooms.map((room) => (
                <tr key={room.roomId}>
                  <td>{room.roomCode}</td>
                  <td>{room.roomType}</td>
                  <td>{room.capacity}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}