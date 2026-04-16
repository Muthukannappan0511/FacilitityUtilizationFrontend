import api from "./api";

// Dashboard
export const getSuperDashboard = async () => {
  const response = await api.get("/api/super/dashboard");
  return response.data;
};

// Branches
export const getSuperBranches = async () => {
  const response = await api.get("/api/super/branches");
  return response.data;
};

export const createSuperBranch = async (payload) => {
  const response = await api.post("/api/super/branches", payload);
  return response.data;
};

// Users
export const getSuperUsers = async () => {
  const response = await api.get("/api/super/users");
  return response.data;
};

export const createSuperUser = async (payload) => {
  const response = await api.post("/api/super/users", payload);
  return response.data;
};

export const updateSuperUser = async (id, payload) =>
  (await api.put(`/api/super/users/${id}`, payload)).data;

export const deleteSuperUser = async (id) =>
  (await api.delete(`/api/super/users/${id}`)).data;


export const getSuperUsageReport = async (from, to, branchId) => {
  const res = await api.get("/api/super/reports/usage", {
    params: { from, to, branchId },
  });
  return res.data;
};

