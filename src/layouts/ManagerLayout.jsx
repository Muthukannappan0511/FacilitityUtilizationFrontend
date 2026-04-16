// import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
// import "../styles/manager.css";
// import "../styles/layout.css";
// export default function ManagerLayout() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const logout = () => {
//     localStorage.clear();
//     navigate("/", { replace: true });
//   };

//   const getTitle = () => {
//     const p = location.pathname;
//     if (p.startsWith("/manager/spaces")) return "Manage Spaces";
//     if (p.startsWith("/manager/bookings")) return "View Bookings";
//     if (p.startsWith("/manager/reports")) return "Reports";
//     return "Dashboard";
//   };

//   const email = localStorage.getItem("email") || "";
//   const role = localStorage.getItem("role") || "Manager";

//   return (
//     <div className="manager-layout text-light">
//       <aside className="sa-sidebar">
//         <div className="sa-brand">
//                     <div className="sa-brand-title">
//                         Facility Booking
//                     </div>
//                     <div className="sa-brand-sub">
//                         Manager Portal
//                     </div>
//                 </div>

//         <nav className="sa-links">
//           <NavLink to="/manager/dashboard" className="sa-link">Dashboard</NavLink>
//           <NavLink to="/manager/spaces" className="sa-link">Manage Spaces</NavLink>
//           <NavLink to="/manager/bookings" className="sa-link">View Bookings</NavLink>
//           <NavLink to="/manager/reports" className="sa-link">Reports</NavLink>
//         </nav>
//         <div style={{height:'60%'}}>

//         </div>

//         <button className="emp-logout w-100" onClick={logout}>
//           Logout
//         </button>
//       </aside>

//       <main className="manager-main">
//         <header className="sa-topbar">
//           <span className="sa-title">{getTitle()}</span>

//           <div className="topbar-right">

//             <div className="topbar-user d-flex gap-3">
//               <i className="bi bi-person-circle topbar-user-icon"></i>

//               <div className="sa-profile-info">
//                 <div className="sa-role">{role}</div>
//                 <div className="sa-email">{email}</div>
//               </div>
//             </div>
//           </div>
//         </header>

//         <section className="manager-content">
//           <Outlet />
//         </section>
//       </main>
//     </div>
//   );
// }


import React, { useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import "../styles/layout.css";
import ProfileMenu from "../components/ProfileMenu";
import ChangePasswordModal from "../components/ChangePasswordModal";

export default function ManagerLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [openPwd, setOpenPwd] = useState(false);

  const logout = () => {
    localStorage.clear();
    navigate("/", { replace: true });
  };

  const getTitle = () => {
    const p = location.pathname;
    if (p.startsWith("/manager/spaces")) return "Manage Spaces";
    if (p.startsWith("/manager/bookings")) return "View Bookings";
    if (p.startsWith("/manager/reports")) return "Reports";
    return "Dashboard";
  };

  const email = localStorage.getItem("email") || "";
  const role = localStorage.getItem("role") || "MANAGER";

  return (
    <div className="app-shell">
      <aside className="app-sidebar">
        <div className="app-brand">
          <div className="app-brand-title">Facility Booking</div>
          <div className="app-brand-sub">Manager Portal</div>
        </div>

        <nav className="app-nav">
          <NavLink to="/manager/dashboard" className={({ isActive }) => `app-link ${isActive ? "active" : ""}`}>
            <i className="bi bi-grid"></i><span>Dashboard</span>
          </NavLink>

          <NavLink to="/manager/spaces" className={({ isActive }) => `app-link ${isActive ? "active" : ""}`}>
            <i className="bi bi-building"></i><span>Manage Spaces</span>
          </NavLink>

          <NavLink to="/manager/bookings" className={({ isActive }) => `app-link ${isActive ? "active" : ""}`}>
            <i className="bi bi-journal-text"></i><span>View Bookings</span>
          </NavLink>

          <NavLink to="/manager/reports" className={({ isActive }) => `app-link ${isActive ? "active" : ""}`}>
            <i className="bi bi-bar-chart"></i><span>Reports</span>
          </NavLink>
        </nav>

        <button className="app-logout" onClick={logout}>
          <i className="bi bi-box-arrow-left"></i> Logout
        </button>
      </aside>

      <main className="app-main">
        <header className="app-topbar">
          <span className="app-title">{getTitle()}</span>

          <div className="app-topbar-right">
            <ProfileMenu
              title="Manager"
              email={email}
              role={role}
              onLogout={logout}
              onChangePassword={() => setOpenPwd(true)}
            />
          </div>
        </header>

        <section className="app-content">
          <Outlet />
        </section>
      </main>

      <ChangePasswordModal open={openPwd} onClose={() => setOpenPwd(false)} />
    </div>
  );
}
