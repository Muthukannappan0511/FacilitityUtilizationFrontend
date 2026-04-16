import React, { useState } from "react";
import { changePassword } from "../auth/AuthService";

export default function ChangePasswordModal({ open, onClose }) {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const submit = async (e) => {
    e.preventDefault();
    setMsg("");

    if (!newPassword || newPassword.length < 6) {
      setMsg("Password must be at least 6 characters");
      return;
    }
    if (newPassword !== confirmPassword) {
      setMsg("Passwords do not match");
      return;
    }

    try {
      setLoading(true);
      await changePassword({ newPassword, confirmPassword });

      setMsg("Password changed successfully");
      setNewPassword("");
      setConfirmPassword("");
      setTimeout(() => onClose?.(), 600);
    } catch (err) {
      setMsg(err?.response?.data?.message || "Failed to change password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal d-block bg-dark bg-opacity-50">
      <div className="modal-dialog">
        <div className="modal-content p-3" style={{ borderRadius: 14 }}>
          <div className="d-flex justify-content-between align-items-center mb-2">
            <h6 className="fw-bold mb-0">Change Password</h6>
            <button className="btn btn-sm btn-outline-secondary" onClick={onClose}>
              ✕
            </button>
          </div>

          {msg && <div className="alert alert-info py-2">{msg}</div>}

          <form onSubmit={submit}>
            <label className="form-label mb-1">New Password</label>
            <input
              type="password"
              className="form-control mb-2"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new password"
            />

            <label className="form-label mb-1">Confirm Password</label>
            <input
              type="password"
              className="form-control mb-3"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter new password"
            />

            <button className="btn btn-dark w-100" disabled={loading}>
              {loading ? "Saving..." : "Submit"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}