import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Playlist from "./pages/Playlist";
import Multilpletabs from "./pages/multilpletabs";
import Tickets from "./pages/Tickets";
import Dashboard from "./pages/Dashboard";
import Viewdetails from "./pages/Viewdetails";
import Register from "./pages/Register";
import Login from "./pages/Login";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import DashboardLayout from "./pages/Dashboard/DashboardLayout";
import TheatreBooking from "./pages/Dashboard/TheatreBooking";
import TicketSuccess  from "./pages/Dashboard/TicketSuccess ";
import Overview from "./pages/Dashboard/Overview";
import Profile from "./pages/Dashboard/Profile";
import Orders from "./pages/Dashboard/Orders";
import Reports from "./pages/Dashboard/Reports";
import Settings from "./pages/Dashboard/Settings";
import Footer from "./components/Footer"

import AOS from "aos";


import Bookmarks from "./pages/Bookmarks";
import { BookingContext } from "./context/BookingContext";


function App() {
   const location = useLocation();

     useEffect(() => {
    AOS.refreshHard();
  }, [location]);
   
  return (
    <BookingContext>
      
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          {/* <Route path="/teams" element={<Teams />} />
          <Route path="/events" element={<Events />} /> */}
          <Route path="/playlist" element={<Playlist/>} />
          <Route path="/multilpletabs" element={<Multilpletabs/>} />
          <Route path="/register" element={<Register/>}/>
           <Route path="/login" element={<Login/>}/>
           <Route path="/dashboard" element={<DashboardLayout />}>

  <Route index element={<Overview />} />
  <Route path="overview" element={<Overview />} />

  {/* <=========> */}
  <Route path="orders" element={<Orders />} />
  <Route path="theatre/:movieName" element={<TheatreBooking />} />
  <Route path="ticket" element={<TicketSuccess />} />
  <Route path="reports" element={<Reports />} />

  {/* <========> */}
  <Route path="profile" element={<Profile />} />
  <Route path="settings" element={<Settings />} />

</Route>

          <Route path="/dashboard/theatre" element={<Tickets />} /> 
           <Route path="/gallery" element={<Dashboard />} />
            <Route path="/gallery" element={<Dashboard />} />
           <Route path="/viewdetails/:id" element={<Viewdetails />} />
        </Routes>
        <Footer/>
    
    </BookingContext>
  );
}

export default App;
