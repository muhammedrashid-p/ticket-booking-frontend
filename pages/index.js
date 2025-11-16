import { useEffect, useState } from "react";
import { getEvents, bookTicket } from "../services/api";

export default function Home() {
  const [events, setEvents] = useState([]);
  const [bookingInfo, setBookingInfo] = useState({
    event_id: "",
    user_name: "",
    user_email: "",
    seats_booked: 1,
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getEvents();
        setEvents(data);
      } catch (err) {
        console.error("Error fetching events:", err);
        setMessage("Failed to load events.");
      }
    };
    fetchData();
  }, []);

  const handleChange = (e) => {
    setBookingInfo({ ...bookingInfo, [e.target.name]: e.target.value });
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!bookingInfo.event_id) {
      setMessage("Please select an event.");
      return;
    }
    const selectedEvent = events.find(e => e.id === parseInt(bookingInfo.event_id));
    if (!selectedEvent) {
      setMessage("Selected event not found.");
      return;
    }
    if (bookingInfo.seats_booked > selectedEvent.available_seats) {
      setMessage(`Only ${selectedEvent.available_seats} seats available.`);
      return;
    }

    try {
      await bookTicket({
        ...bookingInfo,
        seats_booked: parseInt(bookingInfo.seats_booked),
      });
      setMessage("Booking successful!");
      setBookingInfo({
        event_id: "",
        user_name: "",
        user_email: "",
        seats_booked: 1,
      });
      // fetch events again
      const updatedEvents = await getEvents();
      setEvents(updatedEvents);
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || "Booking failed.");
    }
  };
    console.log(events);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Events</h1>
      <ul>
        {events.length === 0 ? (
          <li>No events available</li>
        ) : (
          events.map((event) => (
            <li key={event.id}>
              <strong>{event.name}</strong> - {event.description} -{" "}
              {event.available_seats} seats available
            </li>
          ))
        )}
      </ul>

      <h2>Book Ticket</h2>
      <form onSubmit={handleBooking}>
        <select
          name="event_id"
          onChange={handleChange}
          required
          value={bookingInfo.event_id}
        >
          <option value="">Select Event</option>
          {events.map((event) => (
            <option
              key={event.id}
              value={event.id}
              disabled={event.available_seats === 0}
            >
              {event.name} {event.available_seats === 0 ? "(Sold Out)" : ""}
            </option>
          ))}
        </select>
        <br />
        <input
          type="text"
          name="user_name"
          placeholder="Your Name"
          onChange={handleChange}
          required
        />
        <br />
        <input
          type="email"
          name="user_email"
          placeholder="Your Email"
          onChange={handleChange}
          required
        />
        <br />
        <input
          type="number"
          name="seats_booked"
          placeholder="Number of Seats"
          min="1"
          onChange={handleChange}
          required
        />
        <br />
        <button type="submit">Book Ticket</button>
      </form>

      {message && <p style={{ marginTop: "10px", fontWeight: "bold" }}>{message}</p>}
    </div>
  );
}
