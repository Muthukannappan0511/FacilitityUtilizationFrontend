import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";

import SuperAdminDashboard from "./pages/superadmin/SuperAdminDashboard";

import BranchAdminLayout from "./layouts/BranchAdminLayout";
import BranchAdminDashboard from "./pages/branchadmin/BranchAdminDashboard";
import ManagerLayout from "./layouts/ManagerLayout";
import ManagerDashboard from "./pages/manager/ManagerDashboard";
import ManagerSpaces from "./pages/manager/ManagerSpaces";
import ManagerBookings from "./pages/manager/ManagerBookings";
import ManagerReports from "./pages/manager/ManagerReports";
import SuperAdminLayout from "./layouts/SuperAdminLayout";
import SuperAdminCreateBranch from "./pages/superadmin/SuperAdminCreateBranch";
import SuperAdminUsers from "./pages/superadmin/SuperAdminUsers";
import SuperAdminReports from "./pages/superadmin/SuperAdminReports";


import { ToastContainer } from "react-toastify";
import BranchAdminAvailableSpaces from "./pages/branchadmin/BranchAdminAvailableSpaces";
import BranchAdminBookings from "./pages/branchadmin/BranchAdminBookings";
import EmployeeDashboard from "./pages/employee/EmployeeDashboard";
import EmployeeMyBookings from "./pages/employee/EmployeeMyBookings";
import EmployeeLayout from "./layouts/EmployeeLayout";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ✅ Public route */}
        <Route path="/" element={<Login />} />

        {/* ✅ SUPER ADMIN (protected) */}
        <Route
          path="/super-admin"
          element={
            <ProtectedRoute role="SUPER_ADMIN">
              <SuperAdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* ✅ BRANCH ADMIN (protect the layout route) */}
        {/* <Route
          path="/branch-admin"
          element={
            <ProtectedRoute role="BRANCH_ADMIN">
              <BranchAdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<BranchAdminDashboard />} />
          <Route path="dashboard" element={<BranchAdminDashboard />} />
          <Route path="book-space" element={<BranchAdminEnterLogs />} />
          <Route path="my-logs" element={<BranchAdminMyLogs />} />
        </Route> */}
        <Route
          path="/branch-admin"
          element={
            <ProtectedRoute role="BRANCH_ADMIN">
              <BranchAdminLayout />
            </ProtectedRoute>
          }
        >
          <Route
            index
            element={<BranchAdminDashboard />}
          />

          <Route
            path="dashboard"
            element={<BranchAdminDashboard />}
          />

          <Route
            path="spaces"
            element={<BranchAdminAvailableSpaces />}
          />

          <Route
            path="bookings"
            element={<BranchAdminBookings />}
          />
        </Route>
        {/* ✅ MANAGER (protect the layout route) */}
        <Route
          path="/manager"
          element={
            <ProtectedRoute role="MANAGER">
              <ManagerLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<ManagerDashboard />} />
          <Route path="dashboard" element={<ManagerDashboard />} />
          <Route path="spaces" element={<ManagerSpaces />} />
          <Route path="bookings" element={<ManagerBookings />} />
          <Route path="reports" element={<ManagerReports />} />
        </Route>

        <Route
          path="/employee"
          element={
            <ProtectedRoute role="EMPLOYEE">
              <EmployeeLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<EmployeeDashboard />} />
          <Route path="dashboard" element={<EmployeeDashboard />} />
          <Route path="bookings" element={<EmployeeMyBookings />} />
        </Route>


        <Route
          path="/super-admin"
          element={
            <ProtectedRoute role="SUPER_ADMIN">
              <SuperAdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<SuperAdminDashboard />} />
          <Route path="dashboard" element={<SuperAdminDashboard />} />
          <Route path="create-branch" element={<SuperAdminCreateBranch />} />
          <Route path="users" element={<SuperAdminUsers />} />
          <Route path="reports" element={<SuperAdminReports />} />
          <Route path="users" element={<SuperAdminUsers />} />
        </Route>


        {/* ✅ Catch-all: if user types any wrong URL -> login */}
        <Route path="*" element={<Login />} />

      </Routes>
      <ToastContainer position="top-right" autoClose={3000} />
    </BrowserRouter>
  );
}







// import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
// import Login from "./pages/Login";
// import ProtectedRoute from "./components/ProtectedRoute";
// import SuperAdminDashboard from "./pages/superadmin/SuperAdminDashboard";
// import ManagerDashboard from "./pages/manager/ManagerDashboard";


// import BranchAdminLayout from "./layouts/BranchAdminLayout";
// import BranchAdminDashboard from "./pages/branchadmin/BranchAdminDashboard";
// import BranchAdminEnterLogs from "./pages/branchadmin/BranchAdminEnterLogs";
// import BranchAdminMyLogs from "./pages/branchadmin/BranchAdminMyLogs";
// import ManagerLayout from "./layouts/ManagerLayout";
// import ManagerSpaces from "./pages/manager/ManagerSpaces";
// import ManagerBookings from "./pages/manager/ManagerBookings";
// const AppRoutes = () => {
//     const navigate = useNavigate();
//     return (
//         <Routes>
//             <Route path="/" element={<Login navigate={navigate} />} />
//             <Route path="/super-admin" element={
//                 <ProtectedRoute role="SUPER_ADMIN"><SuperAdminDashboard /></ProtectedRoute>
//             } />

//             <Route path="/branch-admin" element={<BranchAdminLayout />}>
//                 <Route index element={<BranchAdminDashboard />} />
//                 <Route path="dashboard" element={<BranchAdminDashboard />} />
//                 <Route path="book-space" element={<BranchAdminEnterLogs />} />
//                 <Route path="my-logs" element={<BranchAdminMyLogs />} />
//             </Route>
//             <Route path="/manager" element={<ManagerLayout />}>
//                 <Route index element={<ManagerDashboard />} />
//                 <Route path="dashboard" element={<ManagerDashboard />} />
//                 <Route path="spaces" element={<ManagerSpaces />} />
//                 <Route path="bookings" element={<ManagerBookings />} />
//             </Route>

//             <Route path="/manager" element={
//                 <ProtectedRoute role="MANAGER"><ManagerDashboard /></ProtectedRoute>
//             } />
//         </Routes>
//     );
// };

// export default function App() {
//     return (
//         <BrowserRouter>
//             <AppRoutes />
//         </BrowserRouter>
//     );
// }

