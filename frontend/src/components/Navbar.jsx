import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        🚇 E-Metro
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/stations">Stations</Link>
        <Link to="/route">Route Finder</Link>
        <Link to="/book-ticket">Book Ticket</Link>
      </div>

      <div className="nav-buttons">
        <Link to="/login" className="login-btn">
          Login
        </Link>

        <Link to="/register" className="register-btn">
          Register
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;