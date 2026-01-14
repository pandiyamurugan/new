import React from 'react'
import Musicalevents from "../Images/musicalevnts-01.png";
import Bannertwo from "../Images/Banner-2.png"

function TechnologyEvents() {
  return (
    <div
  className="my-20 bg-cover bg-center"
  style={{ backgroundImage: `url(${Bannertwo})` }}
>
        <div className="flex flex-col md:flex-row px-4  py-10 mx-auto max-w-7xl items-center">
        <div className="w-full md:w-1/2">
        <img
         src={Musicalevents}
         className="rounded-xl shadow-md hidden"/>
        </div>
        <div className="w-full md:w-1/2 my-20 py-20">
           <span className="text-purple-600  font-semibold text-sm uppercase font-bold" data-aos="fade-left">Why Meetups</span>
           <h2 className="text-2xl md:text-4xl  mt-2 mb-4 text-white font-semifold" data-aos="fade-left">Discover More than 3000+ technology Events</h2>
           <p className="text-gray-600 mb-6 text-white" data-aos="fade-left">
             Connect with innovators, developers, and industry leaders from around
        the world. Attend workshops, conferences, and networking sessions to
        grow your skills and expand your professional network.
           </p>
           <div className="flex gap-4">
            <button className="px-6 py-2 bg-red-500 text-white rounded hover:bg-purple-700 transition" data-aos="fade-left">
                Explore Events
            </button>
            <button className="px-6 py-2 bg-red-500 text-white rounded hover:bg-purple-700 transition" data-aos="fade-left">
                Learn More
            </button>
           </div>
        </div>
        </div> 
    </div>
  )
}

export default TechnologyEvents