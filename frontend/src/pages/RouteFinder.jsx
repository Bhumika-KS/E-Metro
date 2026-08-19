import { useEffect, useState } from "react";
import axios from "axios";

function RouteFinder() {
  const [stations, setStations] = useState([]);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [route, setRoute] = useState([]);
  const [stops, setStops] = useState(0);
  const [fare, setFare] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStations = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/stations"
        );

        setStations(response.data);
      } catch (error) {
        console.error("Failed to fetch stations:", error);
        setError("Unable to load stations.");
      }
    };

    fetchStations();
  }, []);

  const findRoute = () => {
    setError("");
    setRoute([]);
    setStops(0);
    setFare(0);

    if (!from || !to) {
      setError("Please select both stations.");
      return;
    }

    if (from === to) {
      setError("Starting station and destination cannot be the same.");
      return;
    }

    const startStation = stations.find(
      (station) => station._id === from
    );

    const destinationStation = stations.find(
      (station) => station._id === to
    );

    if (!startStation || !destinationStation) {
      setError("Unable to find selected stations.");
      return;
    }

    let selectedRoute;

    if (startStation.order < destinationStation.order) {
      selectedRoute = stations.filter(
        (station) =>
          station.order >= startStation.order &&
          station.order <= destinationStation.order
      );
    } else {
      selectedRoute = stations
        .filter(
          (station) =>
            station.order <= startStation.order &&
            station.order >= destinationStation.order
        )
        .sort((a, b) => b.order - a.order);
    }

    const numberOfStops = Math.abs(
      startStation.order - destinationStation.order
    );

    const estimatedFare = 10 + Math.ceil(numberOfStops / 2) * 5;

    setRoute(selectedRoute);
    setStops(numberOfStops);
    setFare(estimatedFare);
  };

  return (
    <div className="route-page">

      <div className="route-header">
        <p>PLAN YOUR JOURNEY</p>
        <h1>Metro Route Finder</h1>
        <span>
          Find the easiest route between two metro stations.
        </span>
      </div>

      <div className="route-box">

        <div className="station-select">
          <label>From</label>

          <select
            value={from}
            onChange={(e) => setFrom(e.target.value)}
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

        <div className="station-select">
          <label>To</label>

          <select
            value={to}
            onChange={(e) => setTo(e.target.value)}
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

        <button
          className="route-button"
          onClick={findRoute}
        >
          Find Route
        </button>

      </div>

      {error && (
        <div className="route-error">
          {error}
        </div>
      )}

      {route.length > 0 && (
        <div className="route-result">

          <h2>Your Route</h2>

          <div className="route-summary">

            <div className="summary-card">
              <span>Stops</span>
              <strong>{stops}</strong>
            </div>

            <div className="summary-card">
              <span>Estimated Fare</span>
              <strong>₹{fare}</strong>
            </div>

            <div className="summary-card">
              <span>Line</span>
              <strong>{route[0].line}</strong>
            </div>

          </div>

          <div className="route-list">

            {route.map((station, index) => (
              <div
                className="route-station"
                key={station._id}
              >

                <div className="route-dot">
                  {index + 1}
                </div>

                <div>
                  <h3>{station.name}</h3>
                  <p>{station.code}</p>
                </div>

              </div>
            ))}

          </div>

        </div>
      )}

    </div>
  );
}

export default RouteFinder;