import React from 'react'
import Banner from '../Images/Bannerimage1.png'
import Eventsdata from '../pages/Eventsdata';
import LastEvents from '../pages/LastEvents';
import Eventscredit from '../pages/Eventscredit'
import TechnologyEvents from '../pages/TechnologyEvents';
import SearchDialog from "../components/SearchDialog";
import { useState } from "react";

function Home() {
    const [open, setOpen] = useState(false);
     const [selectedCategory, setSelectedCategory] = useState("");
  return (
    <div>
     <div
      className="w-full h-[400px] sm:h-[500px] lg:h-screen flex flex-col items-start justify-center px-10 bg-cover bg-center"
      style={{ backgroundImage: `url(${Banner})` }}
    >
      <h1 className="text-white text-2xl md:text-6xl font-bold text-left mb-4 max-w-3xl" data-aos="fade-up">
        <span className="text-red-500" data-aos="fade-up">Bringing</span> communities together through live events.
      </h1>

      <p className="text-white text-lg max-w-2xl" data-aos="fade-up">
        LocalEventHub helps you discover what’s happening around you — from music nights to cultural festivals and everything in between.
      </p>
        <button
        data-aos="fade-up"
         className="px-5 py-4 text-1xl mt-4 mx-2 h-10 flex items-center justify-center bg-red-500 rounded-full text-white"
      onClick={() => setOpen(true)}
    readOnly>
        Todays Events
      </button>
       {open && <SearchDialog onClose={() => setOpen(false)} />}
            
    </div>
     <Eventsdata onCategoryChange={setSelectedCategory} />
      <LastEvents selectedCategory={selectedCategory} />
     <Eventscredit/>
    
    <TechnologyEvents/>
    </div>
    
  )
}

export default Home
