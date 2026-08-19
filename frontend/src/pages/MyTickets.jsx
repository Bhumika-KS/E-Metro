import { useEffect, useState } from "react";
import axios from "axios";

function MyTickets() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setError("Please login to view your tickets.");
          setLoading(false);
          return;
        }

        const response = await axios.get(
          "http://localhost:5000/api/bookings/my-bookings",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setTickets(response.data);
      } catch (error) {
        console.error(error);

        setError(
          error.response?.data?.message ||
            "Unable to load tickets."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTickets();
  }, []);

  if (loading) {
    return (
      <div className="tickets-page">
        <div className="tickets-loading">
          Loading your tickets...
        </div>
      </div>
    );
  }

  return (
    <div className="tickets-page">

      <div className="tickets-header">
        <p>YOUR JOURNEYS</p>

        <h1>My E-Metro Tickets</h1>

        <span>
          View all your booked metro journeys in one place.
        </span>
      </div>

      {error && (
        <div className="tickets-error">
          {error}
        </div>
      )}

      {!error && tickets.length === 0 && (
        <div className="no-tickets">
          <div className="no-ticket-icon">🎫</div>

          <h2>No tickets yet</h2>

          <p>
            You haven't booked any metro tickets yet.
          </p>
        </div>
      )}

      <div className="tickets-list">
        {tickets.map((ticket) => (
          <div
            className="my-ticket-card"
            key={ticket._id}
          >

            <div className="ticket-top">
              <div>
                <p>BOOKING ID</p>
                <strong>{ticket.ticketId}</strong>
              </div>

              <span className="ticket-status">
                {ticket.status || "Booked"}
              </span>
            </div>

            <div className="journey">

              <div className="station">
                <span>FROM</span>
                <strong>{ticket.from}</strong>
              </div>

              <div className="journey-line">
                ● ───────── ●
              </div>

              <div className="station destination">
                <span>TO</span>
                <strong>{ticket.to}</strong>
              </div>

            </div>

            <div className="ticket-bottom">

              <div>
                <span>Passengers</span>
                <strong>{ticket.passengers}</strong>
              </div>

              <div>
                <span>Fare</span>
                <strong>₹{ticket.fare}</strong>
              </div>

              <div>
                <span>Booked On</span>
                <strong>
                  {new Date(ticket.createdAt).toLocaleDateString()}
                </strong>
              </div>

            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default MyTickets;