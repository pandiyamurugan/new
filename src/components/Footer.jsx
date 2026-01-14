import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="w-full bg-red-600 text-white py-4">
      {/* <div className="flex justify-center gap-8 text-sm">

        <Link
          to="/"
          className="hover:scale-110 transition-transform duration-200"
        >
          Home
        </Link>
        <Link
          to="/"
          className="hover:scale-110 transition-transform duration-200"
        >
          Events
        </Link>

        <Link
          to="/"
          className="hover:scale-110 transition-transform duration-200"
        >
          Discover
        </Link>

        <Link
          to="/"
          className="hover:scale-110 transition-transform duration-200"
        >
          Contact
        </Link>

      </div> */}

      <p className="text-center text-xs mt-2">
        © 2026 LocalEventHub — Smart Event Discovery Platform
      </p>
    </footer>
  );
}

export default Footer;
