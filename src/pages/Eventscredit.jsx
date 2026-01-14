import React from 'react'
import Oursiconic1 from "../Images/images-02.jpg" ;
import Oursiconic2 from "../Images/images-03.webp" ;
import Oursiconic3 from "../Images/images-04.webp" ;
import Oursiconic4 from "../Images/images-05.jpg" ;
import Oursiconic5 from "../Images/images-06.webp" ;
import Oursiconic6 from "../Images/images-07.jpg" ;
import Oursiconic7 from "../Images/images-08.jpg" ;

function  Eventscredit() {
  const ourmultipleevents =[
    {
   images:Oursiconic1
    },
     {
   images:Oursiconic2
    },
     {
   images:Oursiconic3
    },
     {
   images:Oursiconic4
    },
     {
   images:Oursiconic5
    },
     {
   images:Oursiconic6
    },
     {
   images:Oursiconic7
    }
  ]
  return (
    <div className="flex flex-col md:flex-row w-full gap-4 my-20 " data-aos="fade-up">

  
  <div className="md:w-[40%] w-full bg-white shadow-lg rounded-lg p-4">
    <h2 className="text-4xl font-semibold mb-2" data-aos="fade-left">Event<span className="text-red-500"> Details</span></h2>
    <p className="text-gray-600" data-aos="fade-left">
      This event brings together people from different backgrounds to enjoy an exciting and memorable experience filled with entertainment, learning, and meaningful connections. Whether you are attending for fun, networking, or personal growth, this event is designed to offer something valuable for everyone. From engaging activities and interactive sessions to inspiring talks and live performances, every moment is carefully planned to ensure you have an enjoyable and enriching time.
    </p>
    <p className="text-gray-600" data-aos="fade-left">The event will take place at a well-equipped venue that is easily accessible and offers a comfortable and safe environment for all attendees. You can expect a lively atmosphere, friendly organizers, and a professionally managed schedule to keep everything running smoothly. Food and refreshments will be available throughout the event, along with dedicated help desks to assist you with any queries or special requirements.</p>
  </div>

  
 <div className="md:w-[60%] w-full overflow-hidden hide-scrollbar">
  <div className="flex animate-scroll-x">

    {[...ourmultipleevents, ...ourmultipleevents].map((item, index) => (
      <div
        key={index}
        className="min-w-[200px] mx-2 bg-white shadow-xl rounded-lg overflow-hidden"
      >
        <img
          src={item.images}
          alt="Event"
          className="h-[400px] w-full object-cover"
          loading="lazy"
        />
      </div>
    ))}

  </div>
</div>


</div>

  )
}

export default Eventscredit