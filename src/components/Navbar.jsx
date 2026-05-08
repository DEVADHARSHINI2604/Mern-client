import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <div>
      <nav className="navbar">
        <NavLink to="/">
          <img
            alt="MongoDB logo"
            className="logo"
            src="https://www.mongodb.com/assets/images/global/MongoDB_Logo.svg"
          />
        </NavLink>

        <NavLink className="create-btn" to="/create">
          Create Employee
        </NavLink>
      </nav>
    </div>
  );
}
