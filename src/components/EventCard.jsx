import React from "react";

function EventCard({ event }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <img
        src={event.image}
        alt={event.title}
        className="w-full h-32 object-cover rounded mb-2"
      />
      <h3 className="font-semibold">{event.title}</h3>
      <p className="text-gray-500 text-sm">{event.description}</p>
      {/* <button
        onClick={() => onLike(event)}
        className="mt-2 bg-red-500 text-white px-3 py-1 rounded"
      >
        ❤️ Like
      </button> */}
    </div>
  );
}

export default EventCard;
