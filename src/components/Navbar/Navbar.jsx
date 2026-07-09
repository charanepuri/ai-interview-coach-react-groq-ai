import "./Navbar.css";
import { FaRobot } from "react-icons/fa";
import ThemeToggle from "../ThemeToggle/ThemeToggle";

function Navbar() {
  return (
    <header className="navbar">

      <div className="container navbar-container">

        <div className="logo">

          <FaRobot className="logo-icon" />

          <span>AI Interview Coach</span>

        </div>

        <nav>

          <ul className="nav-links">

            <li>
              <a href="#hero">Home</a>
            </li>

            <li>
              <a href="#how-it-works">About</a>
            </li>

            <li>
              <a href="#features">Features</a>
            </li>

          </ul>

        </nav>

        <ThemeToggle />

      </div>

    </header>
  );
}

export default Navbar;