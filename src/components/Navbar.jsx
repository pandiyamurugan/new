import React, { useEffect, useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";

function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkLoginStatus = () => {
      const status = localStorage.getItem("isLoggedIn");
      setIsLoggedIn(status === "true");
    };

    checkLoginStatus();
    window.addEventListener("storage", checkLoginStatus);

    return () => {
      window.removeEventListener("storage", checkLoginStatus);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("currentUser");
    setIsLoggedIn(false);
    navigate("/login");
    setMenuOpen(false);
  };

  return (
    <nav className="bg-[#01395D] px-6 py-4">
      <div className="flex justify-between items-center">
        
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-white">
          LocalEventHub
        </Link>

        {/* Mobile Button */}
        <button
          className="md:hidden text-white text-xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        {/* Desktop Menu */}
        <ul className="hidden md:flex text-white items-center">
          {!isLoggedIn && (
            <>
              <NavItem to="/register">Register</NavItem>
              <NavItem to="/login">Login</NavItem>
              <NavItem to="/dashboard">Events</NavItem>
              <NavItem to="/gallery">Meetups</NavItem>
              <NavItem to="/playlist">Playlist</NavItem>
            </>
          )}

          {isLoggedIn && (
            <>
              <NavItem to="/dashboard">Events</NavItem>
              <NavItem to="/gallery">Meetups</NavItem>
              <NavItem to="/playlist">Playlist</NavItem>
              <li className="mx-2">
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 rounded bg-red-500 hover:bg-red-600 font-bold"
                >
                  Logout
                </button>
              </li>
            </>
          )}
        </ul>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="md:hidden mt-4 bg-[#01395D] p-4 space-y-2 text-white">
          {!isLoggedIn && (
            <>
              <MobileNavItem to="/register" setMenuOpen={setMenuOpen}>Register</MobileNavItem>
              <MobileNavItem to="/login" setMenuOpen={setMenuOpen}>Login</MobileNavItem>
              <MobileNavItem to="/dashboard" setMenuOpen={setMenuOpen}>Events</MobileNavItem>
              <MobileNavItem to="/gallery" setMenuOpen={setMenuOpen}>Dashboard</MobileNavItem>
              <MobileNavItem to="/playlist" setMenuOpen={setMenuOpen}>Playlist</MobileNavItem>
            </>
          )}

          {isLoggedIn && (
            <>
              <MobileNavItem to="/dashboard" setMenuOpen={setMenuOpen}>Events</MobileNavItem>
              <MobileNavItem to="/gallery" setMenuOpen={setMenuOpen}>Dashboard</MobileNavItem>
              <MobileNavItem to="/playlist" setMenuOpen={setMenuOpen}>Playlist</MobileNavItem>

              <button
                onClick={handleLogout}
                className="w-full py-2 rounded bg-red-500 hover:bg-red-600 font-bold"
              >
                Logout
              </button>
            </>
          )}
        </ul>
      )}
    </nav>
  );
}

function NavItem({ to, children }) {
  return (
    <li className="mx-2">
      <NavLink
        to={to}
        className={({ isActive }) =>
          `px-4 py-2 rounded font-bold ${
            isActive ? "bg-white text-[#01395D]" : "text-red-500"
          }`
        }
      >
        {children}
      </NavLink>
    </li>
  );
}

function MobileNavItem({ to, children, setMenuOpen }) {
  return (
    <li>
      <NavLink
        to={to}
        onClick={() => setMenuOpen(false)}
        className={({ isActive }) =>
          `block py-2 px-4 rounded font-bold ${
            isActive ? "bg-white text-[#01395D]" : "text-red-500"
          }`
        }
      >
        {children}
      </NavLink>
    </li>
  );
}

export default Navbar;
