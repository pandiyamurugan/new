import React from "react";
import { useNavigate } from "react-router-dom";

const movies = [
  "Smart Beats Festival",
  "Discover Live: Music Edition",
  "NextWave Music Night",
  "Pulse Events Live",
  "SoundScape Discovery",
  "BeatFinder Concert Series",
  "Rhythm Connect Live",
  "Echo Music Experience",
  "VibeTrack Festival"
];

export default function Theatre() {
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-8 text-center">Now Showing</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {movies.map((movie) => (
          <div
            key={movie}
            onClick={() => navigate(`/dashboard/theatre/${movie}`)}
            className="cursor-pointer bg-white shadow-lg rounded-lg p-4 text-center hover:scale-105 transition"
          >
            <div className="text-xl font-semibold mb-2">{movie}</div>
            <img
              src={`https://via.placeholder.com/300x200?text=${movie}`}
              alt={movie}
              className="w-full h-48 object-cover rounded"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
