import axios from "axios";

// Laravel backend is running on port 80 via Sail
const API_BASE = "http://localhost/api";

export const getEvents = async () => {
  try {
    const response = await axios.get(`${API_BASE}/events`);
    return response.data;
  } catch (err) {
    console.error("Error fetching events:", err.response || err);
    throw err;
  }
};

export const bookTicket = async (bookingInfo) => {
  try {
    const response = await axios.post(`${API_BASE}/bookings`, bookingInfo);
    return response.data;
  } catch (err) {
    console.error("Error booking ticket:", err.response || err);
    throw err;
  }
};
