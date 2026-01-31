import { useState } from "react";
import { Link } from "react-router-dom";
import "../css/Nav.css";

function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* Left Section */}
      <div className="navbar-left">
        <Link to="/" className="logo">Animix</Link>
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/catalog" className="nav-link">Catalog</Link>
        <Link to="/news" className="nav-link">News</Link>
        <Link to="/Library" className="nav-link">Library</Link>
      </div>

      {/* Center Search */}
      <div className="navbar-center">
        <form className="search-form" onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Search anime..." />
          <button type="submit" className="search-btn">
            <img src="/assets/search.png" alt="Search" />
          </button>
        </form>
      </div>

      {/* Right Avatar */}
      <div className="navbar-right">
        <div className="user-avatar" onClick={() => setOpen(!open)}>
          <img src="/assets/user.png" alt="User" />
        </div>
        {open && (
          <div className="dropdown-menu">
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
            <Link to="/profile">Profile</Link>
            <Link to="/settings">Settings</Link>
            <button>Logout</button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default NavBar;
