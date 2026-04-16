// import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
// import { useState, useRef, useEffect } from "react";
// import "../styles/superadmin.css";
// import "../styles/layout.css";
// export default function SuperAdminLayout() {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [openProfile, setOpenProfile] = useState(false);
//   const profileRef = useRef(null);

//   const logout = () => {
//     localStorage.clear();
//     navigate("/", { replace: true });
//   };

//   // Close dropdown on outside click
//   useEffect(() => {
//     const handler = (e) => {
//       if (profileRef.current && !profileRef.current.contains(e.target)) {
//         setOpenProfile(false);
//       }
//     };
//     document.addEventListener("mousedown", handler);
//     return () => document.removeEventListener("mousedown", handler);
//   }, []);

//   const formatRole = (value) =>
//     value
//       ?.replace(/_/g, " ")
//       .toLowerCase()
//       .replace(/\b\w/g, (c) => c.toUpperCase()) || "Super Admin";

//   const email = localStorage.getItem("email") || "";
//   const role = formatRole(localStorage.getItem("role"));

//   const title = (() => {
//     const p = location.pathname;
//     if (p.startsWith("/super-admin/create-branch")) return "Create Branch";
//     if (p.startsWith("/super-admin/users")) return "User Management";
//     if (p.startsWith("/super-admin/reports")) return "Reports";
//     return "Dashboard";
//   })();

//   return (
//     <div className="sa-layout">
//       {/* Sidebar */}
//       <aside className="sa-sidebar">
//         <div className="sa-brand">
//           <div className="sa-brand-title">Facility Booking</div>
//           <div className="sa-brand-sub">Super Admin Portal</div>
//         </div>

//         <nav className="sa-nav">
//           <NavLink to="/super-admin/dashboard" className="sa-link">
//             <i className="bi bi-grid"></i>
//             <span>Dashboard</span>
//           </NavLink>

//           <NavLink to="/super-admin/create-branch" className="sa-link">
//             <i className="bi bi-building-add"></i>
//             <span>Create Branch</span>
//           </NavLink>

//           <NavLink to="/super-admin/users" className="sa-link">
//             <i className="bi bi-people"></i>
//             <span>User Management</span>
//           </NavLink>

//           <NavLink to="/super-admin/reports" className="sa-link">
//             <i className="bi bi-bar-chart"></i>
//             <span>Reports</span>
//           </NavLink>
//         </nav>
//       </aside>

//       {/* Main */}
//       <main className="sa-main">
//         {/* Topbar */}
//         <header className="sa-topbar">
//           <span className="sa-title">{title}</span>

//           <div
//             className="sa-profile"
//             ref={profileRef}
//             onClick={() => setOpenProfile(!openProfile)}
//           >
//             <i className="bi bi-person-circle"></i>
//             <div className="sa-profile-info">
//               <div className="sa-role">{role}</div>
//               <div className="sa-email">{email}</div>
//             </div>

//             {openProfile && (
//               <div className="sa-profile-menu">
//                 {/* <button onClick={() => navigate("/super-admin/change-password")}>
//                   Change Password
//                 </button> */}
//                 <button className="danger" onClick={logout}>
//                   Logout
//                 </button>
//               </div>
//             )}
//           </div>
//         </header>

//         {/* Content */}
//         <section className="sa-content">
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

export default function SuperAdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [openPwd, setOpenPwd] = useState(false);

  const logout = () => {
    localStorage.clear();
    navigate("/", { replace: true });
  };

  const title = (() => {
    const p = location.pathname;
    if (p.startsWith("/super-admin/create-branch")) return "Create Branch";
    if (p.startsWith("/super-admin/users")) return "User Management";
    if (p.startsWith("/super-admin/reports")) return "Reports";
    return "Dashboard";
  })();

  const email = localStorage.getItem("email") || "";
  const role = localStorage.getItem("role") || "SUPER_ADMIN";

  return (
    <div className="app-shell">
      <aside className="app-sidebar">
        <div className="app-brand">
          <div className="app-brand-title">Facility Booking</div>
          <div className="app-brand-sub">Super Admin Portal</div>
        </div>

        <nav className="app-nav">
          <NavLink to="/super-admin/dashboard" className={({ isActive }) => `app-link ${isActive ? "active" : ""}`}>
            <i className="bi bi-grid"></i><span>Dashboard</span>
          </NavLink>

          <NavLink to="/super-admin/create-branch" className={({ isActive }) => `app-link ${isActive ? "active" : ""}`}>
            <i className="bi bi-building-add"></i><span>Create Branch</span>
          </NavLink>

          <NavLink to="/super-admin/users" className={({ isActive }) => `app-link ${isActive ? "active" : ""}`}>
            <i className="bi bi-people"></i><span>User Management</span>
          </NavLink>

          <NavLink to="/super-admin/reports" className={({ isActive }) => `app-link ${isActive ? "active" : ""}`}>
            <i className="bi bi-bar-chart"></i><span>Reports</span>
          </NavLink>
        </nav>

        <button className="app-logout" onClick={logout}>
          <i className="bi bi-box-arrow-left"></i> Logout
        </button>
      </aside>

      <main className="app-main">
        <header className="app-topbar">
          <span className="app-title">{title}</span>

          <div className="app-topbar-right">
            <ProfileMenu
              title="Super Admin"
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
