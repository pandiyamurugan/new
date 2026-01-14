import { useMemo, useContext } from "react";
import { events } from "../data/events";
import EventCard from "./EventCard";
import { BookmarkContext } from "../context/BookingContext";

function SearchDialog({ onClose }) {
 

  const todayEvents = useMemo(() => {
    return events.slice(0, 6);
  }, []);

  return (
   <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 p-2">
  <div className="bg-white w-full max-w-5xl p-4 sm:p-6 rounded-xl max-h-[90vh] overflow-y-auto">
    <h2 className="text-xl font-bold mb-4">Today’s Events</h2>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {todayEvents.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>

    <button
      onClick={onClose}
      className="mt-6 text-blue-600"
    >
      Close
    </button>
  </div>
</div>


  );
}

export default SearchDialog;
