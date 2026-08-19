import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Stations from "./pages/Stations";
import RouteFinder from "./pages/RouteFinder";
import Booking from "./pages/Booking";
import MyTickets from "./pages/MyTickets";
import Home from "./pages/Home";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/stations" element={<Stations />} />
        <Route path="/route-finder" element={<RouteFinder />} />
        <Route path="/book-ticket" element={<Booking />} />
        <Route path="/my-tickets" element={<MyTickets />} />
        <Route path="/route-finder" element={<RouteFinder />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;