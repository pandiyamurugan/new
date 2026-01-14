import { useState, useMemo } from "react";
import Newevents01 from "../../Images/Newevents01.jpg";
import Newevents02 from "../../Images/Newevents02.jpg";
import Newevents03 from "../../Images/Newevents03.jpg";
import Newevents04 from "../../Images/Newevents04.png";
import Newevents05 from "../../Images/Newevents05.jpg";
import Newevents06 from "../../Images/Newevents06.jpg";

// <========>
const eventsData = [
  {
    id: 1,
    category: "Music",
    title: "Rock Music Night",
    subtitle: "Live Band Show",
    image: Newevents01,
  },
  {
    id: 2,
    category: "Music",
    title: "Classical Evening",
    subtitle: "Peaceful Vibes",
    image: Newevents02,
  },
  {
    id: 3,
    category: "Meetups",
    title: "Startup Meetup",
    subtitle: "Networking Event",
    image: Newevents03,
  },
  {
    id: 4,
    category: "DJ",
    title: "DJ Party Night",
    subtitle: "EDM Blast",
    image: Newevents04,
  },
  {
    id: 5,
    category: "Concerts",
    title: "Live Concert",
    subtitle: "Mega Show",
    image:Newevents05,
  },
  {
    id: 6,
    category: "Meetups",
    title: "Tech Meetup",
    subtitle: "Developers Meet",
    image: Newevents06,
  },
];

const categories = ["All", "Music", "Meetups", "DJ", "Concerts"];

export default function EventsTabs() {
  const [activeTab, setActiveTab] = useState("All");

  /* ✅ useMemo for Filtering */
  const filteredEvents = useMemo(() => {
    if (activeTab === "All") return eventsData;
    return eventsData.filter(event => event.category === activeTab);
  }, [activeTab]);

  return (
    <div className="p-6 max-w-7xl mx-auto">

      {/* Heading */}
      <h1 className="text-3xl font-semibold text-center mb-8">
        <span className="text-red-500">Music Events</span> Hub
      </h1>

      {/* Tabs */}
      <div className="flex flex-wrap gap-4 justify-center mb-10">
        {categories.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2 rounded font-medium transition-all duration-300
              ${activeTab === tab 
                ? "bg-red-500 text-white shadow-lg scale-105" 
                : "bg-gray-200 hover:bg-gray-300"}`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
        {filteredEvents.map(event => (
          <div
            key={event.id}
            className="rounded-xl shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300 bg-white"
          >
            <img
              src={event.image}
              className="h-48 w-full object-cover"
              alt={event.title}
            />

            <div className="p-4">
              <h3 className="font-semibold text-red-500 text-lg mb-1">{event.title}</h3>
              <p className="text-gray-500">{event.subtitle}</p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
