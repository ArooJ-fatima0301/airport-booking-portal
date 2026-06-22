import { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../context/AuthContext';
import toast, { Toaster } from 'react-hot-toast';
import SeatSelector from '../../components/SeatSelector';

export default function SearchFlights() {
  const { user } = useAuth();
  const { flights, addBooking } = useAppData();
  const [filters, setFilters] = useState({ from: '', to: '', date: '' });
  const [results, setResults] = useState(flights);
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [selectedSeat, setSelectedSeat] = useState(null);

  useEffect(() => {
    setResults(flights);
  }, [flights]);

  const handleSearch = () => {
    const filtered = flights.filter((flight) => {
      const matchFrom = filters.from ? flight.from.toLowerCase().includes(filters.from.toLowerCase()) : true;
      const matchTo = filters.to ? flight.to.toLowerCase().includes(filters.to.toLowerCase()) : true;
      const matchDate = filters.date ? flight.date === filters.date : true;
      return matchFrom && matchTo && matchDate;
    });
    setResults(filtered);
  };

  const handleBook = () => {
    if (!selectedFlight) return;
    if (!selectedSeat) {
      toast.error('Please select a seat first!');
      return;
    }

    const newBooking = {
      id: 'BK' + Date.now(),
      userId: user.id,
      flightId: selectedFlight.id,
      from: selectedFlight.from,
      to: selectedFlight.to,
      date: selectedFlight.date,
      airline: selectedFlight.airline,
      price: selectedFlight.price,
      seat: selectedSeat,
      status: 'Confirmed',
      bookedAt: new Date().toISOString(),
    };

    addBooking(newBooking);
    toast.success(`Booked! Seat ${selectedSeat} on ${selectedFlight.id}`);
    setSelectedFlight(null);
    setSelectedSeat(null);
  };

  return (
    <Layout>
      <Toaster />
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Search Flights</h1>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-5 grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div>
            <label className="text-xs text-gray-500 block mb-1">From</label>
            <input
              value={filters.from}
              onChange={(e) => setFilters({ ...filters, from: e.target.value })}
              placeholder="e.g. Lahore"
              className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 dark:bg-gray-700 dark:text-white"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">To</label>
            <input
              value={filters.to}
              onChange={(e) => setFilters({ ...filters, to: e.target.value })}
              placeholder="e.g. Dubai"
              className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 dark:bg-gray-700 dark:text-white"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">Date</label>
            <input
              type="date"
              value={filters.date}
              onChange={(e) => setFilters({ ...filters, date: e.target.value })}
              className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 dark:bg-gray-700 dark:text-white"
            />
          </div>
          <div className="flex items-end">
            <button
              onClick={handleSearch}
              className="w-full bg-teal-600 hover:bg-teal-700 text-white py-2 rounded-lg font-semibold transition"
            >
              Search
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">Found {results.length} flights</p>
          {results.map((flight) => (
            <div
              key={flight.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-teal-100 dark:bg-teal-900 flex items-center justify-center text-teal-700 dark:text-teal-300 font-bold text-sm">
                  {flight.airline.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <p className="font-semibold text-gray-800 dark:text-white">
                    {flight.from} → {flight.to}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {flight.airline} · {flight.date} · {flight.time}
                  </p>
                  <p className="text-xs text-gray-400">
                    {flight.duration} · {flight.seats} seats left
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div>
                  <p className="text-xl font-bold text-teal-700 dark:text-teal-400">
                    Rs. {flight.price.toLocaleString()}
                  </p>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      flight.status === 'On Time'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {flight.status}
                  </span>
                </div>
                <button
                  onClick={() => {
                    setSelectedFlight(flight);
                    setSelectedSeat(null);
                  }}
                  className="bg-teal-600 hover:bg-teal-700 text-white px-5 py-2 rounded-lg font-medium transition"
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {selectedFlight && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 w-full max-w-lg">
              <h2 className="text-lg font-bold text-gray-800 dark:text-white mb-1">Select Your Seat</h2>
              <p className="text-sm text-gray-500 mb-4">
                {selectedFlight.from} → {selectedFlight.to} · {selectedFlight.airline}
              </p>
              <SeatSelector selected={selectedSeat} onSelect={setSelectedSeat} />
              {selectedSeat && (
                <p className="text-center text-teal-600 font-medium mt-3">Selected: Seat {selectedSeat}</p>
              )}
              <div className="flex gap-3 mt-5">
                <button
                  onClick={() => setSelectedFlight(null)}
                  className="flex-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleBook}
                  className="flex-1 bg-teal-600 hover:bg-teal-700 text-white py-2 rounded-lg font-semibold transition"
                >
                  Confirm Booking
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
