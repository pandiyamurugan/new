import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function TicketSuccess() {
  const location = useLocation();
  const navigate = useNavigate();

  const { movie, seats = [], total = 0 } = location.state || {};

  // Save booking history
  useEffect(() => {
    if (!movie || seats.length === 0) return;

    const previousHistory =
      JSON.parse(localStorage.getItem("bookingHistory")) || [];

    const newBooking = {
      id: Date.now(),
      movie,
      seats,
      total,
      date: new Date().toLocaleString(),
    };

    localStorage.setItem(
      "bookingHistory",
      JSON.stringify([...previousHistory, newBooking])
    );
  }, [movie, seats, total]);

  return (
    <div className="max-w-xl mx-auto bg-white shadow-xl rounded-xl p-8 text-center mt-10">

      <h2 className="text-3xl font-semibold mb-8">
        <span className="text-red-500">Successfully</span> Booked
      </h2>

      <div className="space-y-4 text-lg">
        <p>
          Movie: <b className="text-red-500">{movie}</b>
        </p>
        <p>
          Seats: <b>{seats.join(", ")}</b>
        </p>
        <p>
          Total Paid: <b>₹{total}</b>
        </p>
        <p className="text-sm text-gray-500">
          Booking Time: {new Date().toLocaleString()}
        </p>
      </div>

      <div className="mt-8 flex justify-center gap-4">
        {/* <button
          onClick={() => navigate("/dashboard/theatre")}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Book Another Ticket
        </button> */}

        <button
          onClick={() => navigate("/gallery")}
          className="bg-gray-800 text-white px-6 py-3 rounded-lg hover:bg-gray-900"
        >
          View History
        </button>
      </div>

    </div>
  );
}
