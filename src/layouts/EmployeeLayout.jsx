// import React from "react";
// import {
//     NavLink,
//     Outlet,
//     useNavigate
// } from "react-router-dom";
// import "../styles/employee.css";
// import "../styles/layout.css";
// export default function EmployeeLayout() {
//     const navigate = useNavigate();

//     const logout = () => {
//         localStorage.clear();
//         navigate("/");
//     };

//     return (
//         <div className="emp-wrapper">
//             {/* Sidebar */}
//             <aside className="sa-sidebar">
//                 <div className="sa-brand">
//                     <div className="sa-brand-title">
//                         Facility Utilization
//                     </div>
//                     <div className="sa-brand-sub">
//                         Employee Portal
//                     </div>
//                 </div>

//                 <div className="emp-sidebar-body">
//                     <nav className="sa-nav">
//                         <NavLink
//                             to="/employee/dashboard"
//                             className={({ isActive }) =>
//                                 `sa-link ${isActive ? "active" : ""}`
//                             }
//                         >
//                             <i className="bi bi-grid"></i>
//                             <span>Dashboard</span>
//                         </NavLink>  

//                         <NavLink
//                             to="/employee/bookings"
//                             className={({ isActive }) =>
//                                 `sa-link ${isActive ? "active" : ""}`
//                             }
//                         >
//                             <i className="bi bi-journal-text"></i>
//                             <span>My Bookings</span>
//                         </NavLink>
//                     </nav>

//                 </div >
//                 <div className="row" style={{height:'70%'}}>

//                 </div>
//                 {/* Logout pinned bottom */}
//                 <button className="emp-logout w-100" onClick={logout}>
//                     <i className="bi bi-box-arrow-left"></i>
//                     Logout
//                 </button>
//             </aside>

//             {/* Main */}
//             <main className="sa-main">
//                 <div className="sa-topbar">
//                     <div className="sa-title">Employee</div>
//                     <div className="sa-profile">
//                         {localStorage.getItem("email") || ""}
//                     </div>
//                 </div>

//                 <div className="emp-content">
//                     <Outlet />
//                 </div>
//             </main>
//         </div>
//     );
// }

import React, { useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import "../styles/layout.css";
import ProfileMenu from "../components/ProfileMenu";
import ChangePasswordModal from "../components/ChangePasswordModal";

export default function EmployeeLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [openPwd, setOpenPwd] = useState(false);

  const logout = () => {
    localStorage.clear();
    navigate("/", { replace: true });
  };

  // ✅ Dynamic title
 
const title = (() => {
    const p = location.pathname;
    if (p.startsWith("/employee/bookings")) return "My Bookings";
    return "Dashboard";
  })();


  const email = localStorage.getItem("email") || "";
  const role = localStorage.getItem("role") || "EMPLOYEE";

  return (
    <div className="app-shell">
      {/* Sidebar */}
      <aside className="app-sidebar">
        <div className="app-brand">
          <div className="app-brand-title">Facility Booking</div>
          <div className="app-brand-sub">Employee Portal</div>
        </div>

        <nav className="app-nav">
          <NavLink
            to="/employee/dashboard"
            className={({ isActive }) =>
              `app-link ${isActive ? "active" : ""}`
            }
          >
            <i className="bi bi-grid"></i>
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/employee/bookings"
            className={({ isActive }) =>
              `app-link ${isActive ? "active" : ""}`
            }
          >
            <i className="bi bi-journal-check"></i>
            <span>My Bookings</span>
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
              title="Employee"
              email={email}
              role={role}
              onLogout={logout}
              onChangePassword={() => setOpenPwd(true)}
            />
          </div>
        </header>

        {/* ✅ White dashboard content */}
        <section className="app-content layout-content">
          <Outlet />
        </section>
      </main>

      {/* Change Password Modal */}
      <ChangePasswordModal
        open={openPwd}
        onClose={() => setOpenPwd(false)}
      />
    </div>
  );
}