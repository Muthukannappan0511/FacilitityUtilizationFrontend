import React, { useState } from "react";
import { createRoom } from "../api/branchAdminApi";

export default function RoomCreateForm({ onCreated }) {
  const [form, setForm] = useState({
    roomCode: "",
    roomType: "LAB",
    capacity: 1,
    availableFrom: "09:00:00",
    availableTo: "17:00:00",
    facilities: "",
    active: true
  });

  const [msg, setMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const resetForm = () => {
    setForm({
      roomCode: "",
      roomType: "LAB",
      capacity: 1,
      availableFrom: "09:00:00",
      availableTo: "17:00:00",
      facilities: "",
      active: true
    });
  };
  const validateForm = (form) => {
    if (!form.roomCode || !form.roomCode.trim()) {
      return "Room Code is required";
    }

    if (form.roomCode.trim().length < 2) {
      return "Room Code must be at least 2 characters";
    }

    if (!form.roomType) {
      return "Room Type is required";
    }

    const allowedTypes = [
      "LAB",
      "CLASSROOM",
      "MEETING_ROOM",
      "COMMON_AREA",
      "OTHER"
    ];
    if (!allowedTypes.includes(form.roomType)) {
      return "Invalid Room Type selected";
    }

    if (!form.capacity || isNaN(form.capacity)) {
      return "Capacity is required";
    }

    if (Number(form.capacity) < 1) {
      return "Capacity must be at least 1";
    }

    if (!form.availableFrom) {
      return "Available From time is required";
    }

    if (!form.availableTo) {
      return "Available To time is required";
    }

    // Compare HH:mm
    const from = form.availableFrom.slice(0, 5);
    const to = form.availableTo.slice(0, 5);

    if (from >= to) {
      return "Available From must be before Available To";
    }

    // Facilities check (optional but clean)
    if (
      form.facilities &&
      !form.facilities.split(",").some(f => f.trim())
    ) {
      return "Facilities field contains invalid value";
    }

    if (typeof form.active !== "boolean") {
      return "Invalid active value";
    }

    return null;
  };
  const submit = async (e) => {
    e.preventDefault();
    setMsg("");

    const error = validateForm(form);
    if (error) {
      setMsg(error);
      return;
    }

    const payload = {
      roomCode: form.roomCode.trim(),
      roomType: form.roomType,
      capacity: Number(form.capacity),

      availableFrom:
        form.availableFrom.length === 5
          ? form.availableFrom + ":00"
          : form.availableFrom,

      availableTo:
        form.availableTo.length === 5
          ? form.availableTo + ":00"
          : form.availableTo,

      facilities: form.facilities.trim()
        ? form.facilities.trim()
        : null,

      active: Boolean(form.active)
    };

    try {
      setSubmitting(true);
      await createRoom(payload);
      setMsg("Room created successfully");
      resetForm();
      onCreated?.();
    } catch (err) {
      setMsg(
        err?.response?.data?.message ||
        err?.response?.data ||
        "Failed to create room"
      );
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <div className="ba-panel">
      <h6 className="fw-bold mb-3">Room Creation</h6>

      {msg && <div className="alert alert-info py-2">{msg}</div>}

      <form onSubmit={submit} className="row g-3">
        {/* Room Code */}
        <div className="col-md-6">
          <label className="form-label fw-semibold">Room Code</label>
          <input
            className="form-control"
            value={form.roomCode}
            onChange={(e) =>
              setForm({ ...form, roomCode: e.target.value })
            }
            placeholder="LAB-01"
            required
          />
        </div>

        {/* Room Type */}
        <div className="col-md-6">
          <label className="form-label fw-semibold">Room Type</label>
          <select
            className="form-select"
            value={form.roomType}
            onChange={(e) =>
              setForm({ ...form, roomType: e.target.value })
            }
          >
            <option value="LAB">LAB</option>
            <option value="CLASSROOM">CLASSROOM</option>
            <option value="MEETING_ROOM">MEETING_ROOM</option>
            <option value="COMMON_AREA">COMMON_AREA</option>
            <option value="OTHER">OTHER</option>
          </select>
        </div>

        {/* Capacity */}
        <div className="col-md-4">
          <label className="form-label fw-semibold">Capacity</label>
          <input
            type="number"
            className="form-control"
            min="1"
            value={form.capacity}
            onChange={(e) =>
              setForm({
                ...form,
                capacity: Number(e.target.value)
              })
            }
            required
          />
        </div>

        {/* Available From */}
        <div className="col-md-4">
          <label className="form-label fw-semibold">Available From</label>
          <input
            type="time"
            className="form-control"
            value={form.availableFrom.slice(0, 5)}
            onChange={(e) =>
              setForm({
                ...form,
                availableFrom: e.target.value + ":00"
              })
            }
            required
          />
        </div>

        {/* Available To */}
        <div className="col-md-4">
          <label className="form-label fw-semibold">Available To</label>
          <input
            type="time"
            className="form-control"
            value={form.availableTo.slice(0, 5)}
            onChange={(e) =>
              setForm({
                ...form,
                availableTo: e.target.value + ":00"
              })
            }
            required
          />
        </div>

        {/* Facilities */}
        <div className="col-12">
          <label className="form-label fw-semibold">Facilities</label>
          <input
            className="form-control"
            value={form.facilities}
            onChange={(e) =>
              setForm({ ...form, facilities: e.target.value })
            }
            placeholder="Projector, AC, Whiteboard"
          />
          <div className="text-muted small mt-1">
            Enter multiple facilities separated by commas.
          </div>
        </div>

        {/* Active */}
        <div className="col-12 d-flex align-items-center gap-2">
          <input
            type="checkbox"
            checked={form.active}
            onChange={(e) =>
              setForm({ ...form, active: e.target.checked })
            }
          />
          <label className="fw-semibold mb-0">Active</label>
        </div>

        {/* Submit */}
        <div className="col-12">
          <button
            className="btn btn-dark w-100 ba-btn-dark"
            disabled={submitting}
          >
            {submitting ? "Creating..." : "Create Room"}
          </button>
        </div>
      </form>
    </div>
  );
}