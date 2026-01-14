import React, { useState, useMemo, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";

const seatPrice = 200;
// <========>
const rows = Array.from({ length: 26 }, (_, i) =>
  String.fromCharCode(65 + i)
);

// <========>
const generateSeats = () => {
  return rows.map(row => {
    return Array.from({ length: 12 }, (_, i) => `${row}${i + 1}`);
  });
};

export default function TheatreBooking() {
  const { movieName } = useParams(); 
  const navigate = useNavigate();
  const seatLayout = useMemo(() => generateSeats(), []);

  const [selectedSeats, setSelectedSeats] = useState([]);

  // <======>
  const toggleSeat = useCallback((seat) => {
    setSelectedSeats(prev => {
      if (prev.includes(seat)) {
        return prev.filter(s => s !== seat);
      } else {
        return [...prev, seat];
      }
    });
  }, []);

//  <======>
  const totalAmount = useMemo(() => {
    return selectedSeats.length * seatPrice;
  }, [selectedSeats]);

  // <======>
  const handlePayNow = () => {
    navigate("/dashboard/ticket", {
      state: {
        movie: movieName,
        seats: selectedSeats,
        total: totalAmount
      }
    });
  };

  return (
    <div className="max-w-7xl mx-auto rounded-xl p-6 md:p-10">

      {/* <========> */}
      <h2 className="text-3xl font-semibold mb-8 text-center">
        <span className="text-red-500">Seat </span>Reservation
      </h2>

      <p className="text-center text-lg mb-8">
        Movie: <b className="text-red-500">{movieName}</b>
      </p>

    {/* <=======> */}
      <div className="space-y-3 overflow-y-auto h-[400px] px-2">

        {seatLayout.map((row, rowIndex) => (
          <div key={rowIndex} className="flex items-center justify-center gap-4">

            {/* <======> */}
            <div className="w-8 font-bold text-red-500">{rows[rowIndex]}</div>

            {/* <======> */}
            <div className="flex gap-2">
              {row.slice(0, 4).map(seat => renderSeat(seat))}
            </div>

            <div className="w-10"></div>

            {/* <========> */}
            <div className="flex gap-2">
              {row.slice(4, 8).map(seat => renderSeat(seat))}
            </div>

            <div className="w-10"></div>

            {/* Last Block */}
            <div className="flex gap-2">
              {row.slice(8, 12).map(seat => renderSeat(seat))}
            </div>

          </div>
        ))}

      </div>

      {/* <==========> */}
      <div className="mt-10 flex flex-col md:flex-row justify-between items-center gap-6 border-t pt-6">

        <div className="text-lg">
          <p>Selected Seats: <b>{selectedSeats.join(", ") || "None"}</b></p>
          <p>Total Amount: <b>₹{totalAmount}</b></p>
        </div>

        <button
          disabled={selectedSeats.length === 0}
          onClick={handlePayNow}
          className="bg-red-500 text-white px-8 py-3 rounded-lg shadow-lg hover:bg-red-600 disabled:opacity-50"
        >
          Pay Now ₹{totalAmount}
        </button>

      </div>

    </div>
  );

  // <=============>
  function renderSeat(seat) {
    const isSelected = selectedSeats.includes(seat);

    return (
      <button
        key={seat}
        onClick={() => toggleSeat(seat)}
        className={`w-10 h-10 md:w-11 md:h-11 rounded-md text-sm font-semibold border transition
          ${
            isSelected
              ? "bg-red-500 text-white"
              : "bg-gray-100 hover:bg-gray-300"
          }
        `}
      >
        {seat.slice(1)}
      </button>
    );
  }
}
