import React, { useState } from "react";
import { createSuperBranch } from "../../api/superAdminApi";
export default function SuperAdminCreateBranch() {
  const [branchId, setBranchId] = useState("");
  const [branchName, setBranchName] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setMsg("");
    setErr("");

    if (!branchId || !branchName.trim()) {
      setErr("All fields are mandatory");
      return;
    }

    try {
      await createSuperBranch({ branchId: Number(branchId), branchName: branchName.trim() });
      setMsg("Branch created successfully");
      setBranchId("");
      setBranchName("");
    } catch (ex) {
      setErr(ex?.response?.data?.message || "Failed to create branch");
    }
  };
  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5">
          <div className="card p-4 shadow-sm">
            <h6 className="fw-bold mb-3">Create Branch</h6>

            {msg && <div className="alert alert-success">{msg}</div>}
            {err && <div className="alert alert-danger">{err}</div>}

            <form onSubmit={submit} className="row g-3">
              <div className="col-12">
                <label className="form-label">Branch ID</label>
                <input
                  type="number"
                  className="form-control"
                  value={branchId}
                  onChange={(e) => setBranchId(e.target.value)}
                  required
                />
              </div>

              <div className="col-12">
                <label className="form-label">Branch Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={branchName}
                  onChange={(e) => setBranchName(e.target.value)}
                  required
                />
              </div>

              <div className="col-12">
                <button type="submit" className="btn btn-dark w-100">
                  Create
                </button>
              </div>
            </form>

          </div>
        </div>
      </div>
    </div>
  );
}