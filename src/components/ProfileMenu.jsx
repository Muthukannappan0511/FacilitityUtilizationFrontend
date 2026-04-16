import React, { useEffect, useRef, useState } from "react";

export default function ProfileMenu({ title, email, role, onLogout, onChangePassword }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="app-profile" ref={ref} onClick={() => setOpen(!open)}>
      <i className="bi bi-person-circle"></i>

      <div className="app-profile-info">
        <div className="app-role">{role || title || "User"}</div>
        <div className="app-email">{email || ""}</div>
      </div>

      {open && (
        <div className="app-profile-menu">
          <button type="button" onClick={(e) => { e.stopPropagation(); onChangePassword?.(); setOpen(false); }}>
            Change Password
          </button>
          <button
            type="button"
            className="danger"
            onClick={(e) => { e.stopPropagation(); onLogout?.(); setOpen(false); }}
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
}
