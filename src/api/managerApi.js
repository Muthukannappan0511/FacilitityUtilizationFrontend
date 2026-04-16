import api from "./api";

export const getManagerDashboard = async (from, to, roomId) =>
  (await api.get("/api/manager/dashboard", {
    params: { from, to, roomId }
  })).data;

export const getManagerRooms = async () =>
  (await api.get("/api/manager/rooms")).data;

export const getManagerLogs = async () =>
  (await api.get("/api/manager/logs")).data;


export const getManagerReport = async (from, to) =>
  (await api.get("/api/manager/report", { params: { from, to } })).data;

export const downloadManagerReportXlsx = async (from, to) => {
  const res = await api.get("/api/manager/report.xlsx", {
    params: { from, to },
    responseType: "blob",
  });
  return res.data;
};
