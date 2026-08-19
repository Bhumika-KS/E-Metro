import { useEffect, useState } from "react";
import axios from "axios";

function Booking() {
   // const userId = "6a7c627c19c4a969c5f580e7";
  const [stations, setStations] = useState([]);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [passengers, setPassengers] = useState(1);

  const [fare, setFare] = useState(0);
  const [ticket, setTicket] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStations = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/stations"
        );

        setStations(response.data);
      } catch (error) {
        console.error("Failed to load stations:", error);
        setError("Unable to load stations.");
      }
    };

    fetchStations();
  }, []);

  const calculateFare = () => {
    setError("");
    setTicket(null);

    if (!from || !to) {
      setError("Please select both stations.");
      return;
    }

    if (from === to) {
      setError("Starting and destination stations cannot be the same.");
      return;
    }

    const startStation = stations.find(
      (station) => station._id === from
    );

    const destinationStation = stations.find(
      (station) => station._id === to
    );

    if (!startStation || !destinationStation) {
      setError("Invalid station selection.");
      return;
    }

    const stops = Math.abs(
      startStation.order - destinationStation.order
    );

    const singleFare = 10 + Math.ceil(stops / 2) * 5;

    setFare(singleFare * passengers);
  };

  const bookTicket = async () => {
    setError("");
    setTicket(null);

    if (!from || !to) {
      setError("Please select both stations.");
      return;
    }

    if (from === to) {
      setError("Starting and destination stations cannot be the same.");
      return;
    }

    if (fare === 0) {
      setError("Please calculate the fare first.");
      return;
    }

    try {
      const startStation = stations.find(
        (station) => station._id === from
      );

      const destinationStation = stations.find(
        (station) => station._id === to
      );

      const token = localStorage.getItem("token");

if (!token) {
  setError("Please login before booking a ticket.");
  return;
}

const response = await axios.post(
  "http://localhost:5000/api/bookings/book",
  {
    from: startStation.name,
    to: destinationStation.name,
    passengers,
    fare,
  },
  {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
);
      
      
    
    setTicket(response.data.booking);
    } catch (error) {
      console.error(error);

      setError(
        error.response?.data?.message ||
          "Unable to book ticket."
      );
    }
  };

  return (
    <div className="booking-page">

      <div className="booking-header">
        <p>TRAVEL WITH E-METRO</p>

        <h1>Book Your Metro Ticket</h1>

        <span>
          Select your journey details and book your ticket.
        </span>
      </div>

      <div className="booking-box">

        <div className="booking-field">
          <label>From</label>

          <select
            value={from}
            onChange={(e) => {
              setFrom(e.target.value);
              setFare(0);
              setTicket(null);
            }}
          >
            <option value="">
              Select starting station
            </option>

            {stations.map((station) => (
              <option
                key={station._id}
                value={station._id}
              >
                {station.name}
              </option>
            ))}
          </select>
        </div>

        <div className="booking-field">
          <label>To</label>

          <select
            value={to}
            onChange={(e) => {
              setTo(e.target.value);
              setFare(0);
              setTicket(null);
            }}
          >
            <option value="">
              Select destination station
            </option>

            {stations.map((station) => (
              <option
                key={station._id}
                value={station._id}
              >
                {station.name}
              </option>
            ))}
          </select>
        </div>

        <div className="booking-field">
          <label>Passengers</label>

          <select
            value={passengers}
            onChange={(e) => {
              setPassengers(Number(e.target.value));
              setFare(0);
              setTicket(null);
            }}
          >
            <option value={1}>1 Passenger</option>
            <option value={2}>2 Passengers</option>
            <option value={3}>3 Passengers</option>
            <option value={4}>4 Passengers</option>
            <option value={5}>5 Passengers</option>
          </select>
        </div>

        <button
          className="fare-button"
          onClick={calculateFare}
        >
          Calculate Fare
        </button>

        {fare > 0 && (
          <div className="fare-display">
            <span>Total Fare</span>
            <strong>₹{fare}</strong>
          </div>
        )}

        {fare > 0 && (
          <button
            className="book-button"
            onClick={bookTicket}
          >
            Book Ticket
          </button>
        )}

      </div>

      {error && (
        <div className="booking-error">
          {error}
        </div>
      )}

      {ticket && (
        <div className="ticket-card">

          <h2>🎫 E-Metro Ticket</h2>

          <div className="ticket-id">
            Ticket ID
            <strong>{ticket.ticketId}</strong>
          </div>

          <div className="ticket-details">

            <div>
              <span>From</span>
              <strong>{ticket.from}</strong>
            </div>

            <div>
              <span>To</span>
              <strong>{ticket.to}</strong>
            </div>

            <div>
              <span>Passengers</span>
              <strong>{ticket.passengers}</strong>
            </div>

            <div>
              <span>Total Fare</span>
              <strong>₹{ticket.fare}</strong>
            </div>

          </div>

          <p className="booking-success">
            Ticket booked successfully!
          </p>

        </div>
      )}

    </div>
  );
}

export default Booking;