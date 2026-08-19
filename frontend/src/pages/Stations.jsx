import { useEffect, useState } from "react";
import axios from "axios";

function Stations() {
  const [stations, setStations] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStations = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/stations"
        );

        setStations(response.data);
      } catch (error) {
        console.error("Failed to fetch stations:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStations();
  }, []);

  const filteredStations = stations.filter((station) =>
    station.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="stations-page">

      <div className="stations-header">
        <p>EXPLORE THE NETWORK</p>

        <h1>Metro Stations</h1>

        <span>
          Find metro stations, lines and station codes easily.
        </span>
      </div>

      <div className="station-search">
        <input
          type="text"
          placeholder="Search station..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <p className="loading-text">
          Loading stations...
        </p>
      ) : (
        <div className="station-grid">

          {filteredStations.map((station) => (
            <div
              className="station-card"
              key={station._id}
            >

              <div className="station-number">
                {station.order}
              </div>

              <div>
                <h3>{station.name}</h3>

                <p>{station.line}</p>

                <span>
                  Station Code: {station.code}
                </span>
              </div>

            </div>
          ))}

        </div>
      )}

      {!loading && filteredStations.length === 0 && (
        <p className="no-stations">
          No station found.
        </p>
      )}

    </div>
  );
}

export default Stations;