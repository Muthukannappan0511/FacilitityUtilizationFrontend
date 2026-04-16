// import api from "./api";

// // Rooms
// export const getRooms = async () => (await api.get("/api/branch/rooms")).data;

// export const createRoom = async (payload) => (await api.post("/api/branch/rooms", payload)).data;
// // Logs (create)
// export const createLog = async (payload) => (await api.post("/api/branch/logs", payload)).data;


// export const getMyLogs = async () => (await api.get("/api/branch/logs/my")).data;
// export const getBranchSummary = async () => (await api.get("/api/branch/dashboard/summary")).data;

import api from "./api";

/* =========================
   ROOMS
========================= */

// Create room
export const createRoom = async (payload) => {
  return (await api.post("/api/branch/rooms", payload)).data;
};

// Update room
export const updateRoom = async (roomId, payload) => {
  return (await api.put(`/api/branch/rooms/${roomId}`, payload)).data;
};

// Toggle room active / inactive
export const toggleRoomActive = async (roomId, active) => {
  return (
    await api.patch(`/api/branch/rooms/${roomId}/active`, { active })
  ).data;
};

// Get all rooms
export const getRooms = async () => {
  return (await api.get("/api/branch/rooms")).data;
};

/* =========================
   LOGS
========================= */

export const createLog = async (payload) => {
  return (await api.post("/api/branch/logs", payload)).data;
};

export const getMyLogs = async () => {
  return (await api.get("/api/branch/logs/my")).data;
};

export const getBranchSummary = async () => {
  return (await api.get("/api/branch/dashboard/summary")).data;
};

/* =========================
   BOOKING APPROVAL
========================= */

// Pending booking requests
export const getPendingBookings = async () => {
  return (await api.get("/api/branch/bookings/pending")).data;
};

// Approve booking
export const approveBooking = async (requestId, comment = "") => {
  return (
    await api.put(
      `/api/branch/bookings/${requestId}/approve`,
      { comment }
    )
  ).data;
};

// Reject booking
export const rejectBooking = async (requestId, comment = "") => {
  return (
    await api.put(
      `/api/branch/bookings/${requestId}/reject`,
      { comment }
    )
  ).data;
};