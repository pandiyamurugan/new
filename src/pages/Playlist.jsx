import React, { useEffect, useState } from "react";
import Eventimages1 from "../Images/images-04.webp";
import Eventimages2 from "../Images/images-05.jpg";
import Eventimages3 from "../Images/images-06.webp";
import Eventimages4 from "../Images/images-07.jpg";
import Eventimages5 from "../Images/images-08.jpg";
import Eventimages6 from "../Images/images-09.webp";
import Eventimages7 from "../Images/images-10.jpg";
import Eventimages8 from "../Images/images-11.avif";
import Eventimages9 from "../Images/images-12.jpg";
import Eventimages10 from "../Images/images-13.jpg";
import Eventimages11 from "../Images/images-14.webp";
import Eventimages12 from "../Images/images-15.jpg";

function Playlist() {
  const groupvideos = [
    { images: Eventimages1 },
    { images: Eventimages2 },
    { images: Eventimages3 },
    { images: Eventimages4 },
    { images: Eventimages5 },
    { images: Eventimages6 },
    { images: Eventimages7 },
    { images: Eventimages8 },
    { images: Eventimages9 },
    { images: Eventimages10 },
    { images: Eventimages11 },
    { images: Eventimages12 },
  ];

  const [visibleImages, setVisibleImages] = useState(4);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setVisibleImages(groupvideos.length);
      setLoading(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-4">
      <div className="my-10">
        <h2 className="text-4xl font-semibold mb-3 text-center" data-aos="fade-up">
          <span className="text-red-500">Our Events</span> Gallery
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto text-center" data-aos="fade-up">
          A glimpse into the memorable events we have successfully organized,
          showcasing moments of engagement, celebration, and meaningful experiences.
        </p>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {groupvideos.slice(0, visibleImages).map((item, index) => (
          
          /* 🔹 CHANGE 1: Added `group` class */
          <div
            key={index}
            className="group h-[300px] rounded shadow-xl overflow-hidden bg-white"
          >
            {/* 🔹 CHANGE 2: Added hover scale & transition */}
            <img
              src={item.images}
              loading={index < 6 ? "eager" : "lazy"}
              className="h-full w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
              alt="Event"
            />
          </div>
        ))}
      </div>

      {/* Loader */}
      {loading && (
        <div className="flex justify-center items-center mt-8">
          <div className="text-lg font-medium animate-pulse">
            Loading more images...
          </div>
        </div>
      )}
    </div>
  );
}

export default Playlist;
