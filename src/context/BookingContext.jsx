import React, { createContext, useState, useCallback } from "react";

export const BookingContext = createContext();

export function BookingProvider({ children }) {
  const [history, setHistory] = useState([]);

  const addBooking = useCallback((booking) => {
    setHistory(prev => [...prev, booking]);
  }, []);

  return (
    <BookingContext.Provider value={{ history, addBooking }}>
      {children}
    </BookingContext.Provider>
  );
}
