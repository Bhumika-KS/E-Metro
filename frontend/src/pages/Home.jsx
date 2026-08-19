import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="hero-section">

        <div className="hero-content">
          <p className="hero-label">
            SMART • SIMPLE • CONNECTED
          </p>

          <h1>
            Your Metro Journey,
            <span> Made Easy.</span>
          </h1>

          <p className="hero-description">
            Plan your journey, find metro stations, calculate fares
            and book your E-Metro ticket — all in one place.
          </p>

          <div className="hero-buttons">
            <Link to="/book-ticket" className="hero-primary">
              🎫 Book a Ticket
            </Link>

            <Link to="/route-finder" className="hero-secondary">
              🧭 Find a Route
            </Link>
          </div>
        </div>

        <div className="metro-visual">

          <div className="metro-circle">
            🚇
          </div>

          <div className="metro-track">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </div>

        </div>

      </section>


      {/* Quick Actions */}
      <section className="quick-section">

        <div className="section-heading">
          <p>EXPLORE E-METRO</p>

          <h2>
            Everything you need for your journey
          </h2>
        </div>

        <div className="quick-grid">

          <Link to="/stations" className="quick-card">
            <div className="quick-icon">🚉</div>

            <h3>Metro Stations</h3>

            <p>
              Explore metro stations and find the station
              that is closest to your destination.
            </p>

            <span>Explore Stations →</span>
          </Link>


          <Link to="/route-finder" className="quick-card">
            <div className="quick-icon">🧭</div>

            <h3>Route Finder</h3>

            <p>
              Find the best route between your starting
              station and destination.
            </p>

            <span>Find Route →</span>
          </Link>


          <Link to="/book-ticket" className="quick-card">
            <div className="quick-icon">🎫</div>

            <h3>Book Ticket</h3>

            <p>
              Calculate your fare and book your metro
              ticket quickly and easily.
            </p>

            <span>Book Now →</span>
          </Link>


          <Link to="/my-tickets" className="quick-card">
            <div className="quick-icon">📋</div>

            <h3>My Tickets</h3>

            <p>
              View your previous bookings and keep track
              of your metro journeys.
            </p>

            <span>View Tickets →</span>
          </Link>

        </div>

      </section>


      {/* Features */}
      <section className="features-section">

        <div className="features-text">

          <p className="section-label">
            WHY E-METRO?
          </p>

          <h2>
            Travel smarter with E-Metro
          </h2>

          <p>
            E-Metro brings essential metro services together
            in one convenient digital platform. Plan your
            journey before you travel and make your metro
            experience simpler.
          </p>

        </div>

        <div className="features-grid">

          <div className="feature-item">
            <span>⚡</span>
            <div>
              <h3>Quick & Easy</h3>
              <p>
                Find routes and book tickets in just a few clicks.
              </p>
            </div>
          </div>

          <div className="feature-item">
            <span>🔐</span>
            <div>
              <h3>Secure Login</h3>
              <p>
                Your account and bookings are protected with
                secure authentication.
              </p>
            </div>
          </div>

          <div className="feature-item">
            <span>💳</span>
            <div>
              <h3>Simple Booking</h3>
              <p>
                Calculate your fare and keep your tickets
                organized in one place.
              </p>
            </div>
          </div>

          <div className="feature-item">
            <span>📱</span>
            <div>
              <h3>Responsive</h3>
              <p>
                Access E-Metro comfortably on different
                screen sizes.
              </p>
            </div>
          </div>

        </div>

      </section>


      {/* CTA */}
      <section className="home-cta">

        <div>
          <p>READY TO TRAVEL?</p>

          <h2>
            Plan your next metro journey today.
          </h2>
        </div>

        <Link to="/book-ticket">
          Book Your Ticket →
        </Link>

      </section>

    </div>
  );
}

export default Home;