// import api from "./api";

// export const suggestRooms = async (payload) => {
//   return (await api.post("/api/employee/rooms/suggest", payload)).data;
// };

// export const createBooking = async (payload) => {
//   return (await api.post("/api/employee/bookings", payload)).data;
// };

// export const getMyBookings = async () => {
//   return (await api.get("/api/employee/bookings/my")).data;
// };

// export const cancelBooking = async (requestId) => {
//   return (await api.delete(`/api/employee/bookings/${requestId}`)).data;
// };
import api from "./api";

// ✅ Suggest rooms (GET with query params)
export const suggestRooms = async ({ branchId, date, start, end, capacity, facilities }) => {
  const res = await api.get("/api/employee/rooms/suggest", {
    params: { branchId, date, start, end, capacity, facilities }
  });
  return res.data; // array
};

// ✅ Create booking request (POST)
export const createBooking = async (payload) => {
  const res = await api.post("/api/employee/bookings", payload);
  return res.data;
};

// ✅ View my bookings (based on backend: GET /api/employee/bookings)
export const getMyBookings = async () => {
  const res = await api.get("/api/employee/bookings");
  return res.data;
};

// ✅ Cancel booking
export const cancelBooking = async (requestId) => {
  const res = await api.delete(`/api/employee/bookings/${requestId}`);
  return res.data;
};