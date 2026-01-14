import React, { useState, useEffect, useRef } from "react";
import Events01 from "../Images/events-01.jpg";
import Events02 from "../Images/events-02.jpg";
import Events03 from "../Images/events-03.webp";
import Events04 from "../Images/events-04.jpg";

function MultipleTabs() {

  
  const EVENT_TIME = new Date("2026-01-10T18:00:00");

  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const timerRef = useRef(null);

  const formatTime = (num) => (num < 10 ? `0${num}` : num);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      const now = new Date();             
      const diff = EVENT_TIME - now;     

      if (diff <= 0) {
        clearInterval(timerRef.current);
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setTimeLeft({ hours, minutes, seconds });

    }, 1000);

    return () => clearInterval(timerRef.current);
  }, []);

  return (
    <div className="px-4 sm:px-10 lg:px-20 py-16">

      {/* Timer Section */}
      <div className="flex flex-col items-center mb-16">
        <h2 className="text-4xl font-semibold mb-4" data-aos="fade-up"><span className="text-red-500">Nex  Event</span> Starts In</h2>

        <div className="flex gap-4 text-3xl font-bold bg-black text-white px-8 py-4 rounded-xl shadow-lg" data-aos="fade-up">
          <span>{formatTime(timeLeft.hours)}</span> :
          <span>{formatTime(timeLeft.minutes)}</span> :
          <span>{formatTime(timeLeft.seconds)}</span>
        </div>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">

        {/* Event 1 */}
        <div className="flex flex-col sm:flex-row bg-white shadow-xl rounded-xl overflow-hidden" data-aos="fade-left">
          <div className="sm:w-1/2">
            <img src={Events01} alt="Live Band Night" className="w-full h-full object-cover" />
          </div>
          <div className="sm:w-1/2 p-6" >
            <h2 className="text-2xl font-bold mb-2">Live Band Night</h2>
            <h3 className="font-semibold">Subheading: <span className="font-normal">Feel the Rhythm, Feel the Energy</span></h3>
            <h3 className="font-semibold mt-1">Event Name: <span className="font-normal">Rock & Roll Fiesta</span></h3>
            <p className="mt-4 text-gray-600">
              Experience an electrifying night with live bands performing classic rock, indie,
              and fusion music. Meet fellow music lovers and dance the night away.
            </p>
          </div>
        </div>

        {/* Event 2 */}
        <div className="flex flex-col sm:flex-row bg-white shadow-xl rounded-xl overflow-hidden" data-aos="fade-right">
          <div className="sm:w-1/2">
            <img src={Events02} alt="DJ Music Party" className="w-full h-full object-cover" />
          </div>
          <div className="sm:w-1/2 p-6">
            <h2 className="text-2xl font-bold mb-2">DJ Music Party</h2>
            <h3 className="font-semibold">Subheading: <span className="font-normal">Where Beats Meet the Streets</span></h3>
            <h3 className="font-semibold mt-1">Event Name: <span className="font-normal">Neon DJ Bash</span></h3>
            <p className="mt-4 text-gray-600">
              Join the ultimate DJ night with high-energy EDM, house, and techno tracks.
              Neon lights, wild vibes, and nonstop dancing.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* Event 3 */}
        <div className="flex flex-col sm:flex-row bg-white shadow-xl rounded-xl overflow-hidden" data-aos="fade-left">
          <div className="sm:w-1/2">
            <img src={Events03} alt="Acoustic Jam Session" className="w-full h-full object-cover" />
          </div>
          <div className="sm:w-1/2 p-6">
            <h2 className="text-2xl font-bold mb-2">Acoustic Jam Session</h2>
            <h3 className="font-semibold">Subheading: <span className="font-normal">Pure Music. Pure Soul.</span></h3>
            <h3 className="font-semibold mt-1">Event Name: <span className="font-normal">Unplugged Evenings</span></h3>
            <p className="mt-4 text-gray-600">
              Relax and unwind with soothing acoustic performances by talented artists.
              A perfect meetup for music lovers.
            </p>
          </div>
        </div>

        {/* Event 4 */}
        <div className="flex flex-col sm:flex-row bg-white shadow-xl rounded-xl overflow-hidden" data-aos="fade-right">
          <div className="sm:w-1/2">
            <img src={Events04} alt="Open Mic" className="w-full h-full object-cover" />
          </div>
          <div className="sm:w-1/2 p-6">
            <h2 className="text-2xl font-bold mb-2">Open Mic Music Meetup</h2>
            <h3 className="font-semibold">Subheading: <span className="font-normal">Your Stage, Your Sound</span></h3>
            <h3 className="font-semibold mt-1">Event Name: <span className="font-normal">Spotlight Sessions</span></h3>
            <p className="mt-4 text-gray-600">
              Showcase your talent or cheer for rising musicians. Enjoy a night full of
              creativity and inspiration.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default MultipleTabs;
