import { createContext, useContext, useState } from 'react';
import { upcomingCohorts, availableSlots } from '../data/programs';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [cohorts, setCohorts] = useState(upcomingCohorts);
  const [slots, setSlots] = useState(availableSlots);
  const [bookings, setBookings] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      from: 'bot',
      text: "Hi! Welcome to Ujjiva by Psquare LLC. I'm here to help you start your engineering leadership journey. How can I assist you today?",
    },
  ]);

  const addBooking = (booking) => {
    setBookings((prev) => [...prev, { ...booking, id: Date.now(), status: 'pending' }]);
  };

  const addCohort = (cohort) => {
    setCohorts((prev) => [...prev, { ...cohort, id: Date.now() }]);
  };

  const updateCohort = (id, updates) => {
    setCohorts((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
  };

  const deleteCohort = (id) => {
    setCohorts((prev) => prev.filter((c) => c.id !== id));
  };

  const addSlot = (slot) => {
    setSlots((prev) => [...prev, { ...slot, id: Date.now() }]);
  };

  const deleteSlot = (id) => {
    setSlots((prev) => prev.filter((s) => s.id !== id));
  };

  const addChatMessage = (message) => {
    setChatMessages((prev) => [...prev, { ...message, id: Date.now() }]);
  };

  const updateBookingStatus = (id, status) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
  };

  return (
    <AppContext.Provider
      value={{
        cohorts,
        slots,
        bookings,
        isAdmin,
        setIsAdmin,
        chatOpen,
        setChatOpen,
        chatMessages,
        addBooking,
        addCohort,
        updateCohort,
        deleteCohort,
        addSlot,
        deleteSlot,
        addChatMessage,
        updateBookingStatus,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
