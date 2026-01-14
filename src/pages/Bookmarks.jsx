import React, { useContext } from "react";
import { BookmarkContext } from "../context/BookingContext";
import EventCard from "../components/EventCard";

function Bookmarks() {
  // const { bookmarks, removeBookmark } = useContext(BookmarkContext);

  // if (bookmarks.length === 0)
  //   return <p className="p-6">No bookmarks yet 😔</p>;

  return (
    // <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
    //   {bookmarks.map((event) => (
    //     <div key={event.id}>
    //       <EventCard
    //         event={event}
    //         onLike={() => removeBookmark(event.id)} // ❤️ remove from bookmarks
    //       />
    //     </div>
    //   ))}
    // </div>
    <div>
      <p>party</p>
    </div>
  );
}

export default Bookmarks;
