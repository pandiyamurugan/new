import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

const DashboardLayout = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden">

     {/* <=====> */}
      <Sidebar open={open} setOpen={setOpen} />

     {/* <=====> */}
      <div className="flex-1 flex flex-col overflow-hidden">

       {/* <=====> */}
        <div className="bg-white shadow px-4 py-3 flex items-center justify-between lg:hidden">
          <button onClick={() => setOpen(true)} className="text-xl">☰</button>
          <h2 className="font-semibold">Dashboard</h2>
        </div>

       {/* <=====> */}
        <div className="flex-1 overflow-y-auto p-6 bg-gray-100">
          <Outlet />
        </div>

      </div>
    </div>
  );
};

export default DashboardLayout;
