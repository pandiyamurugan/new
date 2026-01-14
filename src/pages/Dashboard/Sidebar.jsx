import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  CalendarIcon,
  FilmIcon,
  ShoppingBagIcon,
  ChartBarIcon,
  Cog6ToothIcon
} from "@heroicons/react/24/outline";

const Sidebar = ({ open, setOpen }) => {
  const location = useLocation();

  
  const isTheatreActive = location.pathname.startsWith("/dashboard/theatre");

  return (
    <>
   
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black bg-opacity-40 lg:hidden z-40"
        ></div>
      )}

      
      <div
        className={`fixed lg:static z-50 top-0 left-0 bottom-0 transform ${
          open ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 transition-transform duration-300`}
      >
        <nav className="flex flex-col space-y-6 items-center mt-10">

          {/* Overview */}
          {/* <NavLink
            to="/dashboard/overview"
            className={({ isActive }) =>
              `p-3 rounded-xl flex items-center justify-center transition ${
                isActive ? "bg-red-600 text-white" : "hover:bg-red-100"
              }`
            }
          >
            <CalendarIcon className="w-10 h-10" />
          </NavLink> */}

          {/* Theatre */}
          {/* <NavLink
            to="/dashboard/theatre"
            className={() =>
              `p-3 rounded-xl flex items-center justify-center transition ${
                isTheatreActive ? "bg-red-600 text-white" : "hover:bg-red-100"
              }`
            }
          >
            <FilmIcon className="w-10 h-10" />
          </NavLink> */}

          {/* Orders */}
          {/* <NavLink
            to="/dashboard/orders"
            className={({ isActive }) =>
              `p-3 rounded-xl flex items-center justify-center transition ${
                isActive ? "bg-red-600 text-white" : "hover:bg-red-100"
              }`
            }
          >
            <ShoppingBagIcon className="w-10 h-10" />
          </NavLink> */}

          {/* Reports */}
          {/* <NavLink
            to="/dashboard/reports"
            className={({ isActive }) =>
              `p-3 rounded-xl flex items-center justify-center transition ${
                isActive ? "bg-red-600 text-white" : "hover:bg-red-100"
              }`
            }
          >
            <ChartBarIcon className="w-10 h-10" />
          </NavLink> */}

          {/* Settings */}
          {/* <NavLink
            to="/dashboard/settings"
            className={({ isActive }) =>
              `p-3 rounded-xl flex items-center justify-center transition ${
                isActive ? "bg-red-600 text-white" : "hover:bg-red-100"
              }`
            }
          >
            <Cog6ToothIcon className="w-10 h-10" />
          </NavLink> */}

        </nav>
      </div>
    </>
  );
};

export default Sidebar;
