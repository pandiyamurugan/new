import React, { useState, useMemo } from "react";
import { FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Newevents07 from "../Images/Newevents07.webp";
import Newevents08 from "../Images/Newevents08.jpg";
import Newevents09 from "../Images/Newevents09.jpg";
import Newevents10 from "../Images/Newevents10.webp";
import Newevents11 from "../Images/Newevents11.jpg";
import Newevents12 from "../Images/Newevents12.jpg";
import Newevents13 from "../Images/Newevents13.jpg";
import Newevents14 from "../Images/Newevents14.png";
import Newevents16 from "../Images/Newevents16.jpg";
import Newevents17 from "../Images/Newevents17.jpg";
import Newevents18 from "../Images/Newevents18.jpg";
import Newevents19 from "../Images/Newevents19.jpg";

const imagesData = [
  { id: 1, title: "Smart Beats Festival", img: Newevents07 },
  { id: 2, title: "Discover Live: Music Edition", img: Newevents16 },
  { id: 3, title: "NextWave Music Night", img: Newevents08 },
  { id: 4, title: "Pulse Events Live", img: Newevents09 },
  { id: 5, title: "SoundScape Discovery", img: Newevents10 },
  { id: 6, title: "BeatFinder Concert Series", img: Newevents11 },
  { id: 7, title: "Rhythm Connect Live", img: Newevents12 },
  { id: 8, title: "Echo Music Experience", img: Newevents13 },
  { id: 9, title: "VibeTrack Festival", img: Newevents14 },
  { id: 10, title: "Sonic Pulse Experience", img: Newevents17 },
{ id: 11, title: "LiveWave Music Fest", img: Newevents18 },
{ id: 12, title: "BeatSphere Concert Night", img: Newevents19 },
];

const ITEMS_PER_PAGE = 6;

export default function Orders() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // 🔍 Filter movies using useMemo
  const filteredImages = useMemo(() => {
    return imagesData.filter(item =>
      item.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  // 📄 Paginate movies using useMemo
  const paginatedImages = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredImages.slice(start, start + ITEMS_PER_PAGE);
  }, [currentPage, filteredImages]);

  const totalPages = Math.ceil(filteredImages.length / ITEMS_PER_PAGE);

  return (
    <div className="max-w-6xl mx-auto p-6">

      {/* 🔍 Search Bar */}
     <div className="mb-8 relative md:w-1/2 lg:w-1/2 w-full items-center mx-auto">
  <FaSearch className="absolute right-4 top-1/2 transform -translate-y-1/2 text-red-500" />

  <input
    type="text"
    placeholder="Search event..."
    value={search}
    onChange={(e) => {
      setSearch(e.target.value);
      setCurrentPage(1);
    }}
    className="w-full border-2 border-red-300  rounded-lg pl-4 pr-4 py-3 shadow outline-none focus:ring-2 focus:ring-red-400"
  />
</div>
<p className="my-5 text-center">Search (or) Click any Movie to Choose Your Ticket</p>

      {/* <=========> */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {paginatedImages.map(item => (
          <div
            key={item.id}
            onClick={() => navigate(`/dashboard/theatre/${item.title}`)}
            className="bg-red-200 shadow-lg rounded-xl overflow-hidden cursor-pointer text-red-800 hover:scale-105 transition"
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-52 object-cover"
            />
            <div className="p-4 text-center text-lg font-semibold">
              {item.title}
            </div>
          </div>
        ))}
      </div>

      {/* 📄 Pagination */}
      <div className="flex justify-center items-center gap-3 mt-10">

        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(p => p - 1)}
          className="px-4 py-2 rounded bg-gray-200 disabled:opacity-50  hover:bg-gray-400 hover:text-red-500 font-bold"
        >
         <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="m18.75 4.5-7.5 7.5 7.5 7.5m-6-15L5.25 12l7.5 7.5" />
</svg>

        </button>

        {[...Array(totalPages)].map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentPage(index + 1)}
            className={`px-4 py-2 rounded-full font-semibold ${
              currentPage === index + 1
                ? "bg-red-500 text-white"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            {index + 1}
          </button>
        ))}

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(p => p + 1)}
          className="px-4 py-2 rounded  disabled:opacity-50 hover:bg-gray-400 hover:text-red-500 font-bold"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="m5.25 4.5 7.5 7.5-7.5 7.5m6-15 7.5 7.5-7.5 7.5" />
</svg>

        </button>

      </div>

    </div>
  );
}
