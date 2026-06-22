import Layout from '../../components/Layout';
import StatCard from '../../components/StatCard';
import { useAppData } from '../../context/AppDataContext';

export default function AdminDashboard() {
  const { flights, bookings, users } = useAppData();
  const confirmedRevenue = bookings
    .filter((booking) => booking.status === 'Confirmed')
    .reduce((sum, booking) => sum + Number(booking.price || 0), 0);

  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Admin Dashboard</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon="✈️" label="Total Flights" value={flights.length} color="teal" />
          <StatCard icon="📋" label="Total Bookings" value={bookings.length} color="blue" />
          <StatCard icon="👥" label="Registered Users" value={users.length} color="amber" />
          <StatCard icon="💰" label="Revenue (Rs.)" value={confirmedRevenue.toLocaleString()} color="teal" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-5">
            <h2 className="font-semibold text-gray-700 dark:text-white mb-3">Recent Bookings</h2>
            <div className="space-y-2">
              {bookings.slice(-5).reverse().map((booking) => (
                <div key={booking.id} className="flex justify-between text-sm">
                  <span className="text-gray-700 dark:text-gray-300">
                    {booking.flightId}: {booking.from} → {booking.to}
                  </span>
                  <span
                    className={`text-xs font-medium ${
                      booking.status === 'Confirmed'
                        ? 'text-green-600'
                        : booking.status === 'Cancelled'
                          ? 'text-red-600'
                          : 'text-yellow-600'
                    }`}
                  >
                    {booking.status}
                  </span>
                </div>
              ))}
              {bookings.length === 0 && <p className="text-gray-400 text-sm">No bookings yet.</p>}
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-5">
            <h2 className="font-semibold text-gray-700 dark:text-white mb-3">Flight Status Overview</h2>
            <div className="space-y-2">
              {flights.map((flight) => (
                <div key={flight.id} className="flex justify-between text-sm">
                  <span className="text-gray-700 dark:text-gray-300">
                    {flight.id}: {flight.from} → {flight.to}
                  </span>
                  <span
                    className={`text-xs font-medium ${
                      flight.status === 'On Time' ? 'text-green-600' : 'text-yellow-600'
                    }`}
                  >
                    {flight.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
