import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";

const imagesData = [
  { id: 1, title: "Smart Beats Festival", img: "https://via.placeholder.com/300x200?text=Avengers" },
  { id: 2, title: "Discover Live: Music Edition", img: "https://via.placeholder.com/300x200?text=Batman" },
  { id: 3, title: "NextWave Music Night", img: "https://via.placeholder.com/300x200?text=Superman" },
  { id: 4, title: "Pulse Events Live", img: "https://via.placeholder.com/300x200?text=Iron+Man" },
  { id: 5, title: "SoundScape Discovery", img: "https://via.placeholder.com/300x200?text=Spider+Man" },
  { id: 6, title: "BeatFinder Concert Series", img: "https://via.placeholder.com/300x200?text=Thor" },
  { id: 7, title: "Rhythm Connect Live", img: "https://via.placeholder.com/300x200?text=Hulk" },
  { id: 8, title: "Echo Music Experience", img: "https://via.placeholder.com/300x200?text=Captain+America" },
  { id: 9, title: "VibeTrack Festival", img: "https://via.placeholder.com/300x200?text=Doctor+Strange" },
];

const ITEMS_PER_PAGE = 3;

export default function Orders() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

// <==============>
  const filteredImages = useMemo(() => {
    return imagesData.filter(item =>
      item.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  // <=========>
  const paginatedImages = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredImages.slice(start, start + ITEMS_PER_PAGE);
  }, [currentPage, filteredImages]);

  const totalPages = Math.ceil(filteredImages.length / ITEMS_PER_PAGE);

  return (
    <div className="max-w-6xl mx-auto p-6">

      {/* 🔍 Search Bar */}
      <div className="mb-8">
        <input
          type="text"
          placeholder="Search movie..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          className="w-full border rounded-lg px-4 py-3 shadow outline-none focus:ring-2 focus:ring-red-400"
        />
        {/* <p className="my-4">Click any one movie to Book Your Ticket</p> */}
      </div>

      {/* <=========> */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {paginatedImages.map(item => (
          <div
            key={item.id}
            onClick={() => navigate(`/dashboard/theatre/${item.title}`)}
            className="bg-white shadow-lg rounded-xl overflow-hidden cursor-pointer hover:scale-105 transition"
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

      {/* <===========> */}
      <div className="flex justify-center items-center gap-3 mt-10">

        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(p => p - 1)}
          className="px-4 py-2 rounded bg-gray-200 disabled:opacity-50 hover:bg-gray-300"
        >
          Previous
        </button>

        {[...Array(totalPages)].map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentPage(index + 1)}
            className={`px-4 py-2 rounded font-semibold ${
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
          className="px-4 py-2 rounded bg-gray-200 disabled:opacity-50 hover:bg-gray-300"
        >
          Next
        </button>

      </div>

    </div>
  );
}
