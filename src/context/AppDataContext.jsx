import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  BOOKINGS_KEY,
  DEFAULT_BOOKINGS,
  DEFAULT_FLIGHTS,
  DEFAULT_USERS,
  FLIGHTS_KEY,
  USERS_KEY,
} from '../data/dummyData';

const AppDataContext = createContext(null);

function readJSON(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function mergeById(defaultItems, storedItems) {
  const map = new Map();
  [...defaultItems, ...storedItems].forEach((item) => {
    if (item?.id !== undefined && item?.id !== null) {
      map.set(item.id, item);
    }
  });
  return Array.from(map.values());
}

export function AppDataProvider({ children }) {
  const [flights, setFlights] = useState(() => readJSON(FLIGHTS_KEY, DEFAULT_FLIGHTS));
  const [bookings, setBookings] = useState(() => readJSON(BOOKINGS_KEY, DEFAULT_BOOKINGS));
  const [users, setUsers] = useState(() => mergeById(DEFAULT_USERS, readJSON(USERS_KEY, [])));

  useEffect(() => {
    localStorage.setItem(FLIGHTS_KEY, JSON.stringify(flights));
  }, [flights]);

  useEffect(() => {
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    const syncFromStorage = (event) => {
      if (event.key === FLIGHTS_KEY) {
        setFlights(readJSON(FLIGHTS_KEY, DEFAULT_FLIGHTS));
      }
      if (event.key === BOOKINGS_KEY) {
        setBookings(readJSON(BOOKINGS_KEY, DEFAULT_BOOKINGS));
      }
      if (event.key === USERS_KEY) {
        setUsers(readJSON(USERS_KEY, DEFAULT_USERS));
      }
    };

    window.addEventListener('storage', syncFromStorage);
    return () => window.removeEventListener('storage', syncFromStorage);
  }, []);

  const api = useMemo(() => ({
    flights,
    bookings,
    users,
    setFlights,
    setBookings,
    setUsers,
    addBooking: (booking) => setBookings((prev) => [...prev, booking]),
    updateBooking: (id, updater) =>
      setBookings((prev) => prev.map((booking) => (booking.id === id ? updater(booking) : booking))),
    updateBookingStatus: (id, status) =>
      setBookings((prev) => prev.map((booking) => (booking.id === id ? { ...booking, status } : booking))),
    addFlight: (flight) => setFlights((prev) => [...prev, flight]),
    updateFlight: (id, nextFlight) =>
      setFlights((prev) => prev.map((flight) => (flight.id === id ? nextFlight : flight))),
    deleteFlight: (id) => setFlights((prev) => prev.filter((flight) => flight.id !== id)),
    addUser: (user) => setUsers((prev) => [...prev, user]),
  }), [flights, bookings, users]);

  return <AppDataContext.Provider value={api}>{children}</AppDataContext.Provider>;
}

export const useAppData = () => useContext(AppDataContext);
