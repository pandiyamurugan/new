import React, { useContext, useMemo } from "react";
import { BookingContext } from "../../context/BookingContext";

function Reports() {
  const { history } = useContext(BookingContext);

  const bookings = useMemo(() => history, [history]);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">Booking History</h2>

      {bookings.length === 0 && (
        <p className="text-gray-500">No bookings yet</p>
      )}

      <div className="space-y-4">
        {bookings.map((item, index) => (
          <div
            key={index}
            className="bg-white shadow rounded-lg p-4 flex justify-between"
          >
            <div>
              <p className="font-semibold">{item.movie}</p>
              <p>Seats: {item.seats.join(", ")}</p>
            </div>
            <div className="font-bold text-red-500">₹{item.total}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Reports;
