import React, { useState, useMemo, useEffect } from "react";
import Latestevents from "../Images/images-01.webp";
import Latestevents00 from "../Images/images-02.jpg";
import Latestevents01 from "../Images/images-03.webp";
import Newevents20 from "../Images/Newevents20.jpg";
import Newevents21 from "../Images/Newevents21.jpg";
import Newevents22 from "../Images/Newevents22.webp";
import Newevents23 from "../Images/Newevents23.jpg";
import Newevents24 from "../Images/Newevents24.jpg";
import Newevents25 from "../Images/Newevents25.jpg";
import Newevents26 from "../Images/Newevents26.png";
import Newevents27 from "../Images/Newevents 27.jpg";
import Newevents28 from "../Images/Newevents28.jpg";

function LastEvents({ selectedCategory }) {

  const [visible, setVisible] = useState(6);

  const groupEvents = [
    {
      image: Newevents20,
      date: "Nov 18, 2023",
      city: "New York, NY",
      category: "workshop",
      work: "Remote",
      heading: "Local Business Networking Workshop",
      description: "Sit gravida felis purus egestas sem tellus"
    },
    {
      image:Newevents21,
      date: "Nov 18, 2023",
      city: "San Francisco, CA",
      category: "workshop",
      work: "Remote",
      heading: "Entrepreneur Meetup & Idea Pitching",
      description: "Sit gravida felis purus egestas sem tellus"
    },
    {
      image: Newevents22,
      date: "Nov 18, 2023",
      city: "Chicago, IL",
      category: "workshop",
      work: "Remote",
      heading: "Community Tech Innovation Workshop",
      description: "Sit gravida felis purus egestas sem tellus"
    },
    {
      image: Newevents23,
      date: "Nov 18, 2023",
      city: "Boston, MA",
      category: "workshop",
      work: "Remote",
      heading: "Startup Founders Networking Event",
      description: "Sit gravida felis purus egestas sem tellus"
    },
    {
      image: Newevents24,
      date: "Nov 18, 2023",
      city: "Miami, FL",
      category: "workshop",
      work: "Remote",
      heading: "Smart City Development Seminar",
      description: "Sit gravida felis purus egestas sem tellus"
    },

    {
      image: Newevents25,
      date: "Nov 18, 2023",
      city: "Austin, TX",
      category: "music",
      work: "Live",
      heading: "Local Bands Live Music Night",
      description: "Sit gravida felis purus egestas sem tellus"
    },
    {
      image: Newevents26,
      date: "Nov 18, 2023",
      city: "Dallas, TX",
      category: "music",
      work: "Live",
      heading: "Open Mic & Acoustic Evening",
      description: "Sit gravida felis purus egestas sem tellus"
    },
    {
      image: Newevents27,
      date: "Nov 18, 2023",
      city: "LA, CA",
      category: "music",
      work: "Live",
      heading: "City DJ Party Festival",
      description: "Sit gravida felis purus egestas sem tellus"
    },
    {
      image: Newevents28,
      date: "Nov 18, 2023",
      city: "NY, NY",
      category: "music",
      work: "Live",
      heading: "Weekend Music Carnival",
      description: "Sit gravida felis purus egestas sem tellus"
    },
  ];

  
  const filteredEvents = useMemo(() => {
    if (!selectedCategory) return groupEvents;
    return groupEvents.filter(e => e.category === selectedCategory);
  }, [selectedCategory]);

  
  useEffect(() => {
    if (selectedCategory === "workshop") {
      setVisible(5);
    } else if (selectedCategory === "music") {
      setVisible(4);
    } else {
      setVisible(6);
    }
  }, [selectedCategory]);

  const visibleEvents = filteredEvents.slice(0, visible);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 my-20" data-aos="fade-up">
      <h2 className="text-4xl font-semibold mb-6">
        Latest <span className="text-red-500">Events</span>
      </h2>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleEvents.map((item, index) => (
          <div
            key={index}
            data-aos="fade-up"
            data-aos-delay={index * 100}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
          >
            <div className="relative">
              <img
                src={item.image}
                alt={item.heading}
                style={{ height: "250px" }}
                className="h-full w-full object-cover"
              />

              <div className="absolute top-6 left-5 flex gap-2">
                <span className="bg-red-500 text-white text-xs px-3 py-1 rounded-full">
                  {item.category}
                </span>
                <span className="bg-white text-gray-700 text-xs px-3 py-1 rounded-full shadow">
                  {item.work}
                </span>
              </div>
            </div>

            <div className="p-4">
              <div className="flex items-center gap-4 text-sm text-gray-500 mb-2">
                <span>{item.date}</span>
                <span>{item.city}</span>
              </div>

              <h3 className="font-semibold text-lg mb-1">
                {item.heading}
              </h3>

              <p className="text-gray-600 text-sm">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {visible < filteredEvents.length && (
        <div className="flex justify-center mt-10">
          <button
            onClick={() => setVisible(filteredEvents.length)}
            className="px-6 py-2 bg-red-500 text-white rounded hover:bg-purple-700 transition"
          >
            See All
          </button>
        </div>
      )}
    </div>
  );
}

export default LastEvents;
