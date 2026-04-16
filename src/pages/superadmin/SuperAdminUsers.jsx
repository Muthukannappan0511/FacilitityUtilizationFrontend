import React, { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import {
  getSuperBranches,
  getSuperUsers,
  createSuperUser,
  updateSuperUser,
  deleteSuperUser,
} from "../../api/superAdminApi";

/* -------------------- Constants -------------------- */
const ROLES = ["SUPER_ADMIN", "BRANCH_ADMIN", "MANAGER", "EMPLOYEE"];
const CREATE_ROLES = ["BRANCH_ADMIN", "MANAGER", "EMPLOYEE"]; // super admin not created normally

/* -------------------- Helpers -------------------- */
function getUserId(u) {
  return u.userId ?? u.id ?? u.user_id ?? u.userID ?? u.uid;
}

function getUserBranchId(u) {
  return (
    u.branchId ??
    u.branch_id ??
    u.branch?.branchId ??
    u.branch?.branch_id ??
    null
  );
}

/* -------------------- Component -------------------- */
export default function SuperAdminUsers() {
  const [branches, setBranches] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  /* Filters */
  const [filterRole, setFilterRole] = useState("");
  const [filterBranch, setFilterBranch] = useState("");
  const [search, setSearch] = useState("");

  /* Create */
  const [createForm, setCreateForm] = useState({
    name: "",
    email: "",
    role: "BRANCH_ADMIN",
    branchId: "",
  });

  /* Edit */
  const [editing, setEditing] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    role: "",
    branchId: "",
  });

  const currentEmail = (localStorage.getItem("email") || "").toLowerCase();

  /* -------------------- Load Data -------------------- */
  const loadData = async () => {
    setLoading(true);
    try {
      const [b, u] = await Promise.all([getSuperBranches(), getSuperUsers()]);
      setBranches(Array.isArray(b) ? b : []);
      setUsers(Array.isArray(u) ? u : []);
    } catch (e) {
      toast.error("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  /* -------------------- Filter Users -------------------- */
  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return users.filter((u) => {
      const roleOk = !filterRole || u.role === filterRole;

      const branchOk =
        !filterBranch || String(getUserBranchId(u)) === String(filterBranch);

      const text = `${u.name ?? ""} ${u.email ?? ""} ${u.role ?? ""}`.toLowerCase();
      const searchOk = !q || text.includes(q);

      return roleOk && branchOk && searchOk;
    });
  }, [users, filterRole, filterBranch, search]);

  /* -------------------- Create User -------------------- */
  const handleCreate = async (e) => {
    e.preventDefault();

    const name = createForm.name.trim();
    const email = createForm.email.trim();

    if (!name || !email) {
      toast.warning("Name and Email are required");
      return;
    }

    // ✅ Branch required for BRANCH_ADMIN / MANAGER / EMPLOYEE
    if (CREATE_ROLES.includes(createForm.role) && !createForm.branchId) {
      toast.warning("Branch is required for this role");
      return;
    }

    try {
      await createSuperUser({
        name,
        email,
        role: createForm.role,
        // ✅ prevent NaN: send null if empty
        branchId: createForm.branchId ? Number(createForm.branchId) : null,
      });

      toast.success("User created successfully");
      setCreateForm({
        name: "",
        email: "",
        role: "BRANCH_ADMIN",
        branchId: "",
      });
      loadData();
    } catch (e) {
      toast.error(e?.response?.data?.message || "Create failed");
    }
  };

  /* -------------------- Edit User -------------------- */
  const openEdit = (user) => {
    const isSelf = (user.email || "").toLowerCase() === currentEmail;
    const isSuperAdmin = user.role === "SUPER_ADMIN";

    if (isSuperAdmin || isSelf) {
      toast.warning("You cannot edit this user");
      return;
    }

    setEditing(user);
    setEditForm({
      name: user.name ?? "",
      role: user.role ?? "",
      branchId: getUserBranchId(user) ?? "",
    });
  };

  const handleUpdate = async () => {
    if (!editing) return;

    const isSelf = (editing.email || "").toLowerCase() === currentEmail;
    const isSuperAdmin = editing.role === "SUPER_ADMIN";

    if (isSuperAdmin || isSelf) {
      toast.warning("You cannot update this user");
      return;
    }

    if (!editForm.name.trim()) {
      toast.warning("Name is required");
      return;
    }

    // ✅ Branch required for BRANCH_ADMIN / MANAGER / EMPLOYEE
    if (CREATE_ROLES.includes(editForm.role) && !editForm.branchId) {
      toast.warning("Branch is required for this role");
      return;
    }

    try {
      await updateSuperUser(getUserId(editing), {
        name: editForm.name.trim(),
        role: editForm.role,
        branchId: editForm.branchId ? Number(editForm.branchId) : null,
      });

      toast.success("User updated successfully");
      setEditing(null);
      loadData();
    } catch (e) {
      toast.error(e?.response?.data?.message || "Update failed");
    }
  };

  /* -------------------- Delete User -------------------- */
  const handleDelete = async (user) => {
    const isSelf = (user.email || "").toLowerCase() === currentEmail;
    const isSuperAdmin = user.role === "SUPER_ADMIN";

    if (isSuperAdmin || isSelf) {
      toast.warning("You cannot delete this user");
      return;
    }

    if (!window.confirm(`Delete ${user.email}?`)) return;

    try {
      await deleteSuperUser(getUserId(user));
      toast.success("User deleted successfully");
      loadData();
    } catch (e) {
      toast.error(e?.response?.data?.message || "Delete failed");
    }
  };

  /* -------------------- UI -------------------- */
  return (
    <div className="row g-4">
      {/* Create User */}
      <div className="col-lg-4">
        <div className="card p-4 shadow-sm">
          <h6 className="fw-bold mb-3">Create User</h6>

          <form onSubmit={handleCreate} className="row g-3">
            <div className="col-12">
              <label className="form-label mb-1">Name</label>
              <input
                className="form-control"
                placeholder="Name"
                value={createForm.name}
                onChange={(e) =>
                  setCreateForm({ ...createForm, name: e.target.value })
                }
              />
            </div>

            <div className="col-12">
              <label className="form-label mb-1">Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="Email"
                value={createForm.email}
                onChange={(e) =>
                  setCreateForm({ ...createForm, email: e.target.value })
                }
              />
            </div>

            <div className="col-12">
              <label className="form-label mb-1">Role</label>
              <select
                className="form-select"
                value={createForm.role}
                onChange={(e) =>
                  setCreateForm({ ...createForm, role: e.target.value })
                }
              >
                {CREATE_ROLES.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>

            <div className="col-12">
              <label className="form-label mb-1">Branch</label>
              <select
                className="form-select"
                value={createForm.branchId}
                onChange={(e) =>
                  setCreateForm({ ...createForm, branchId: e.target.value })
                }
                // ✅ Branch required for these roles
                required={CREATE_ROLES.includes(createForm.role)}
              >
                <option value="">Select Branch</option>
                {branches.map((b) => (
                  <option key={b.branchId} value={b.branchId}>
                    {b.branchName} ({b.branchId})
                  </option>
                ))}
              </select>
            </div>

            <div className="col-12">
              <button className="btn btn-dark w-100" disabled={loading}>
                {loading ? "Please wait..." : "Create"}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* User Management */}
      <div className="col-lg-8">
        <div className="card p-4 shadow-sm">
          <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
            <h6 className="fw-bold mb-0">User Management</h6>
            <button className="btn btn-outline-secondary btn-sm" onClick={loadData}>
              Refresh
            </button>
          </div>

          {/* Filters */}
          <div className="row g-2 mb-3">
            <div className="col-md-4">
              <input
                className="form-control"
                placeholder="Search name/email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="col-md-4">
              <select
                className="form-select"
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
              >
                <option value="">All Roles</option>
                {ROLES.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>

            <div className="col-md-4">
              <select
                className="form-select"
                value={filterBranch}
                onChange={(e) => setFilterBranch(e.target.value)}
              >
                <option value="">All Branches</option>
                {branches.map((b) => (
                  <option key={b.branchId} value={b.branchId}>
                    {b.branchName} ({b.branchId})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {loading ? (
            <div>Loading...</div>
          ) : (
            <div className="table-responsive">
              <table className="table align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Branch</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredUsers.map((u) => {
                    const isSelf = (u.email || "").toLowerCase() === currentEmail;
                    const isSuperAdmin = u.role === "SUPER_ADMIN";

                    return (
                      <tr key={getUserId(u) ?? u.email}>
                        <td>{u.name}</td>
                        <td>{u.email}</td>
                        <td>
                          <span className="badge bg-secondary">{u.role}</span>
                        </td>
                        <td>{getUserBranchId(u) ?? "-"}</td>

                        <td className="text-end">
                          {/* ✅ SUPER_ADMIN has no actions */}
                          {isSuperAdmin ? (
                            <span className="text-muted">—</span>
                          ) : (
                            <>
                              <button
                                className="btn btn-sm btn-outline-primary me-2"
                                onClick={() => openEdit(u)}
                                disabled={isSelf}
                                title={isSelf ? "You cannot edit yourself" : "Edit"}
                              >
                                Edit
                              </button>

                              <button
                                className="btn btn-sm btn-outline-danger"
                                onClick={() => handleDelete(u)}
                                disabled={isSelf}
                                title={isSelf ? "You cannot delete yourself" : "Delete"}
                              >
                                Delete
                              </button>
                            </>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Edit Modal */}
      {editing && (
        <div className="modal d-block bg-dark bg-opacity-50">
          <div className="modal-dialog">
            <div className="modal-content p-3">
              <h6 className="fw-bold mb-3">Edit User</h6>

              <label className="form-label mb-1">Name</label>
              <input
                className="form-control mb-2"
                value={editForm.name}
                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
              />

              <label className="form-label mb-1">Role</label>
              <select
                className="form-select mb-2"
                value={editForm.role}
                onChange={(e) => setEditForm({ ...editForm, role: e.target.value })}
              >
                {ROLES.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>

              <label className="form-label mb-1">Branch</label>
              <select
                className="form-select mb-3"
                value={editForm.branchId}
                onChange={(e) =>
                  setEditForm({ ...editForm, branchId: e.target.value })
                }
              >
                <option value="">No Branch</option>
                {branches.map((b) => (
                  <option key={b.branchId} value={b.branchId}>
                    {b.branchName} ({b.branchId})
                  </option>
                ))}
              </select>

              <div className="text-end">
                <button
                  className="btn btn-outline-secondary me-2"
                  onClick={() => setEditing(null)}
                >
                  Cancel
                </button>

                <button className="btn btn-dark" onClick={handleUpdate}>
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}













// import React, { useEffect, useMemo, useState } from "react";
// import { toast } from "react-toastify";
// import {
//   getSuperBranches,
//   getSuperUsers,
//   createSuperUser,
//   updateSuperUser,
//   deleteSuperUser,
// } from "../../api/superAdminApi";

// /* -------------------- Constants -------------------- */
// const ROLES = ["SUPER_ADMIN", "BRANCH_ADMIN", "MANAGER", "EMPLOYEE"];

// /* -------------------- Helpers -------------------- */
// function getUserId(u) {
//   return u.userId ?? u.id ?? u.user_id ?? u.userID ?? u.uid;
// }

// function getUserBranchId(u) {
//   return (
//     u.branchId ??
//     u.branch_id ??
//     u.branch?.branchId ??
//     u.branch?.branch_id ??
//     null
//   );
// }

// /* -------------------- Component -------------------- */
// export default function SuperAdminUsers() {
//   const [branches, setBranches] = useState([]);
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);

//   /* Filters */
//   const [filterRole, setFilterRole] = useState("");
//   const [filterBranch, setFilterBranch] = useState("");
//   const [search, setSearch] = useState("");

//   /* Create */
//   const [createForm, setCreateForm] = useState({
//     name: "",
//     email: "",
//     role: "BRANCH_ADMIN",
//     branchId: "",
//   });

//   /* Edit */
//   const [editing, setEditing] = useState(null);
//   const [editForm, setEditForm] = useState({
//     name: "",
//     role: "",
//     branchId: "",
//   });

//   const currentEmail = (localStorage.getItem("email") || "").toLowerCase();

//   /* -------------------- Load Data -------------------- */
//   const loadData = async () => {
//     setLoading(true);
//     try {
//       const [b, u] = await Promise.all([
//         getSuperBranches(),
//         getSuperUsers(),
//       ]);
//       setBranches(Array.isArray(b) ? b : []);
//       setUsers(Array.isArray(u) ? u : []);
//     } catch (e) {
//       toast.error("Failed to load data");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadData();
//   }, []);

//   /* -------------------- Filter Users -------------------- */
//   const filteredUsers = useMemo(() => {
//     return users.filter((u) => {
//       const roleOk = !filterRole || u.role === filterRole;
//       const branchOk =
//         !filterBranch ||
//         String(getUserBranchId(u)) === String(filterBranch);

//       const text = `${u.name ?? ""} ${u.email ?? ""} ${u.role ?? ""}`.toLowerCase();
//       return roleOk && branchOk && text.includes(search.toLowerCase());
//     });
//   }, [users, filterRole, filterBranch, search]);

//   /* -------------------- Create User -------------------- */
//   const handleCreate = async (e) => {
//     e.preventDefault();

//     if (!createForm.name.trim() || !createForm.email.trim()) {
//       toast.warning("Name and Email are required");
//       return;
//     }

//     if (
//       ["BRANCH_ADMIN", "MANAGER", "EMPLOYEE"].includes(createForm.role) &&
//       !createForm.branchId
//     ) {
//       toast.warning("Branch is required for this role");
//       return;
//     }

//     try {
//       await createSuperUser({
//         name: createForm.name.trim(),
//         email: createForm.email.trim(),
//         role: createForm.role,
//         branchId: createForm.branchId ? Number(createForm.branchId) : null,
//       });

//       toast.success("User created successfully");
//       setCreateForm({
//         name: "",
//         email: "",
//         role: "BRANCH_ADMIN",
//         branchId: "",
//       });
//       loadData();
//     } catch (e) {
//       toast.error(e?.response?.data?.message || "Create failed");
//     }
//   };

//   /* -------------------- Edit User -------------------- */
//   const openEdit = (user) => {
//     if (
//       user.role === "SUPER_ADMIN" ||
//       user.email?.toLowerCase() === currentEmail
//     ) {
//       toast.warning("You cannot edit this user");
//       return;
//     }

//     setEditing(user);
//     setEditForm({
//       name: user.name ?? "",
//       role: user.role ?? "",
//       branchId: getUserBranchId(user) ?? "",
//     });
//   };

//   const handleUpdate = async () => {
//     try {
//       await updateSuperUser(getUserId(editing), {
//         name: editForm.name.trim(),
//         role: editForm.role,
//         branchId: Number(editForm.branchId) || null,
//       });

//       toast.success("User updated successfully");
//       setEditing(null);
//       loadData();
//     } catch (e) {
//       toast.error("Update failed");
//     }
//   };

//   /* -------------------- Delete User -------------------- */
//   const handleDelete = async (user) => {
//     if (
//       user.role === "SUPER_ADMIN" ||
//       user.email?.toLowerCase() === currentEmail
//     ) {
//       toast.warning("You cannot delete this user");
//       return;
//     }

//     if (!window.confirm(`Delete ${user.email}?`)) return;

//     try {
//       await deleteSuperUser(getUserId(user));
//       toast.success("User deleted successfully");
//       loadData();
//     } catch (e) {
//       toast.error("Delete failed");
//     }
//   };

//   /* -------------------- UI -------------------- */
//   return (
//     <div className="row g-4">
//       {/* Create User */}
//       <div className="col-lg-4">
//         <div className="card p-4 shadow-sm">
//           <h6 className="fw-bold mb-3">Create User</h6>

//           <form onSubmit={handleCreate} className="row g-3">
//             <input
//               className="form-control"
//               placeholder="Name"
//               value={createForm.name}
//               onChange={(e) =>
//                 setCreateForm({ ...createForm, name: e.target.value })
//               }
//             />

//             <input
//               type="email"
//               className="form-control"
//               placeholder="Email"
//               value={createForm.email}
//               onChange={(e) =>
//                 setCreateForm({ ...createForm, email: e.target.value })
//               }
//             />

//             <select
//               className="form-select"
//               value={createForm.role}
//               onChange={(e) =>
//                 setCreateForm({ ...createForm, role: e.target.value })
//               }
//             >
//               <option value="BRANCH_ADMIN">BRANCH_ADMIN</option>
//               <option value="MANAGER">MANAGER</option>
//               <option value="EMPLOYEE">EMPLOYEE</option>
//             </select>

//             <select
//               className="form-select"
//               value={createForm.branchId}
//               onChange={(e) =>
//                 setCreateForm({ ...createForm, branchId: e.target.value })
//               }
//             >
//               <option value="">Select Branch</option>
//               {branches.map((b) => (
//                 <option key={b.branchId} value={b.branchId}>
//                   {b.branchName}
//                 </option>
//               ))}
//             </select>

//             <button className="btn btn-dark w-100" disabled={loading}>
//               {loading ? "Please wait..." : "Create"}
//             </button>
//           </form>
//         </div>
//       </div>

//       {/* User Management */}
//       <div className="col-lg-8">
//         <div className="card p-4 shadow-sm">
//           <h6 className="fw-bold mb-3">User Management</h6>

//           {loading ? (
//             <div>Loading...</div>
//           ) : (
//             <table className="table align-middle">
//               <thead>
//                 <tr>
//                   <th>Name</th>
//                   <th>Email</th>
//                   <th>Role</th>
//                   <th>Branch</th>
//                   <th className="text-end">Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredUsers.map((u) => (
//                   <tr key={getUserId(u)}>
//                     <td>{u.name}</td>
//                     <td>{u.email}</td>
//                     <td>{u.role}</td>
//                     <td>{getUserBranchId(u) ?? "-"}</td>
//                     <td className="text-end">
//                       {u.role === "SUPER_ADMIN" ? (
//                         <span className="text-muted">—</span>
//                       ) : (
//                         <>
//                           <button
//                             className="btn btn-sm btn-outline-primary me-2"
//                             onClick={() => openEdit(u)}
//                             disabled={
//                               u.email?.toLowerCase() === currentEmail
//                             }
//                           >
//                             Edit
//                           </button>
//                           <button
//                             className="btn btn-sm btn-outline-danger"
//                             onClick={() => handleDelete(u)}
//                             disabled={
//                               u.email?.toLowerCase() === currentEmail
//                             }
//                           >
//                             Delete
//                           </button>
//                         </>
//                       )}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           )}
//         </div>
//       </div>

//       {/* Edit Modal */}
//       {editing && (
//         <div className="modal d-block bg-dark bg-opacity-50">
//           <div className="modal-dialog">
//             <div className="modal-content p-3">
//               <h6>Edit User</h6>

//               <input
//                 className="form-control mb-2"
//                 value={editForm.name}
//                 onChange={(e) =>
//                   setEditForm({ ...editForm, name: e.target.value })
//                 }
//               />

//               <select
//                 className="form-select mb-3"
//                 value={editForm.role}
//                 onChange={(e) =>
//                   setEditForm({ ...editForm, role: e.target.value })
//                 }
//               >
//                 {ROLES.map((r) => (
//                   <option key={r}>{r}</option>
//                 ))}
//               </select>

//               <div className="text-end">
//                 <button
//                   className="btn btn-secondary me-2"
//                   onClick={() => setEditing(null)}
//                 >
//                   Cancel
//                 </button>
//                 <button className="btn btn-dark" onClick={handleUpdate}>
//                   Save
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }