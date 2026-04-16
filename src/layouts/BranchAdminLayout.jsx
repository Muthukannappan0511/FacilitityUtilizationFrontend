

// import React from "react";
// import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
// import "../styles/branchadmin.css";
// import "../styles/layout.css";

// export default function BranchAdminLayout() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const logout = () => {
//     localStorage.clear();
//     navigate("/");
//   };

//   const title = (() => {
//     const p = location.pathname;
//     if (p.includes("/branch-admin/spaces")) return "Available Spaces";
//     if (p.includes("/branch-admin/bookings")) return "Bookings";
//     return "Dashboard";
//   })();

//   return (
//     <div className="ba-wrapper">
//       <aside className="ba-sidebar">
//         <div className="ba-brand">
//           <div className="ba-brand-title">Facility Utilization</div>
//           <div className="ba-brand-sub">Branch Admin Portal</div>
//         </div>

//         <nav className="ba-nav">
//           <NavLink to="/branch-admin/dashboard" className="ba-link">Dashboard</NavLink>
//           <NavLink to="/branch-admin/spaces" className="ba-link">Available Spaces</NavLink>
//           <NavLink to="/branch-admin/bookings" className="ba-link">Bookings</NavLink>
//         </nav>

//         <button className="ba-logout" onClick={logout}>Logout</button>
//       </aside>

//       <main className="ba-main">
//         <div className="ba-topbar">
//           <span className="ba-topbar-title">{title}</span>
//         </div>

//         {/* ✅ WHITE DASHBOARD AREA */}
//         <div className="ba-content layout-content">
//           <Outlet />
//         </div>
//       </main>
//     </div>
//   );
// }

import React, { useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import "../styles/layout.css";
import ProfileMenu from "../components/ProfileMenu";
import ChangePasswordModal from "../components/ChangePasswordModal";

export default function BranchAdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [openPwd, setOpenPwd] = useState(false);

  const logout = () => {
    localStorage.clear();
    navigate("/", { replace: true });
  };

  // ✅ Dynamic title based on route
  const title = (() => {
    const p = location.pathname;
    if (p.startsWith("/branch-admin/spaces")) return "Available Spaces";
    if (p.startsWith("/branch-admin/bookings")) return "Bookings";
    return "Dashboard";
  })();

  const email = localStorage.getItem("email") || "";
  const role = localStorage.getItem("role") || "BRANCH_ADMIN";

  return (
    <div className="app-shell">
      {/* Sidebar */}
      <aside className="app-sidebar">
        <div className="app-brand">
          <div className="app-brand-title">Facility Booking</div>
          <div className="app-brand-sub">Branch Admin Portal</div>
        </div>

        <nav className="app-nav">
          <NavLink
            to="/branch-admin/dashboard"
            className={({ isActive }) =>
              `app-link ${isActive ? "active" : ""}`
            }
          >
            <i className="bi bi-grid"></i>
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/branch-admin/spaces"
            className={({ isActive }) =>
              `app-link ${isActive ? "active" : ""}`
            }
          >
            <i className="bi bi-building"></i>
            <span>Available Spaces</span>
          </NavLink>

          <NavLink
            to="/branch-admin/bookings"
            className={({ isActive }) =>
              `app-link ${isActive ? "active" : ""}`
            }
          >
            <i className="bi bi-journal-text"></i>
            <span>Bookings</span>
          </NavLink>
        </nav>

        {/* Logout */}
        <button className="app-logout" onClick={logout}>
          <i className="bi bi-box-arrow-left"></i>
          <span>Logout</span>
        </button>
      </aside>

      {/* Main */}
      <main className="app-main">
        <header className="app-topbar">
          <span className="app-title">{title}</span>

          <div className="app-topbar-right">
            <ProfileMenu
              title="Branch Admin"
              email={email}
              role={role}
              onLogout={logout}
              onChangePassword={() => setOpenPwd(true)}
            />
          </div>
        </header>

        {/* ✅ White dashboard area */}
        <section className="app-content layout-content">
          <Outlet />
        </section>
      </main>

      {/* Change password modal */}
      <ChangePasswordModal
        open={openPwd}
        onClose={() => setOpenPwd(false)}
      />
    </div>
  );
}
