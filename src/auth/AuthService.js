
import api from "../api/api";

export const login = async (email, password) => {
  const res = await api.post("/api/auth/login", { email, password });
  return res.data;
};

export const changePassword = async (payload) => {
  const res = await api.post("/api/auth/change-password", payload);
  return res.data;
};

export const logout = () => {
  localStorage.clear();
};
