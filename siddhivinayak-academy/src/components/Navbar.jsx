import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/images/logo.png";

function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-container">
        <div className="logo-section">
          <img src={logo} alt="Siddhivinayak Academy" />
          <div>
            <h2>Siddhivinayak Academy</h2>
            <span>Residential School (4th – 10th Std)</span>
          </div>
        </div>

        <nav>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/staff">Founder</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li className="admission-btn">
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
