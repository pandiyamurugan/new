import React from 'react';
import { FaMapMarkerAlt } from "react-icons/fa";

function Eventsdata({ onCategoryChange }) {
  return (
    <div className="flex justify-center mt-[-20px] px-2" data-aos="fade-up">
      <div className="flex flex-wrap w-[90%] sm:w-[85%] md:w-[750px] lg:w-[1200px] bg-white shadow-xl  rounded-xl px-10 py-10 gap-4">

        <div className="flex flex-col flex-1 min-w-[150px]">
          <label className="text-red-500 mb-2 font-bold">Search</label>
          <input
            className="py-2 px-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-400 focus:outline-none"
            placeholder="Search"
          />
        </div>

         <div className="flex flex-col flex-1 min-w-[150px]">
          <label className="text-red-500 mb-2 font-bold">Categories</label>

          <select
            onChange={(e) => onCategoryChange(e.target.value)}
            className="py-2 px-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-red-400 focus:outline-none"
          >
            <option value="">Select Category</option>
            <option value="workshop">Workshop</option>
            <option value="music">Music</option>
          </select>
        </div>

    <div className="flex flex-col flex-1 min-w-[150px] relative">
  <label className="text-red-500 mb-2 font-bold">Location</label>

  
  <FaMapMarkerAlt
    className="absolute right-3 top-[45px] text-red-500 cursor-pointer hover:scale-110 transition"
    onClick={() => window.open("https://www.google.com/maps", "_blank")}
  />

  <input
    className="py-2 px-3 pr-10 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-400"
    placeholder="Enter Location"
  />
</div>

        <div className="flex flex-col flex-1 min-w-[150px]">
  <label className="text-red-500 mb-2 font-bold">Date</label>
  <input
    type="date"
    className="py-2 px-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-400"
  />
</div>


      </div>
    </div>
  )
}

export default Eventsdata
