import Layout from '../components/Layout';
import StatCard from '../components/StatCard';
import { useAuth } from '../context/AuthContext';
import { useAppData } from '../context/AppDataContext';

export default function Dashboard() {
  const { user } = useAuth();
  const { flights, bookings } = useAppData();
  const myBookings = bookings.filter((booking) => booking.userId === user?.id);

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
            Welcome, {user?.name}!
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            Here's your portal overview.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon="✈️" label="Total Flights" value={flights.length} color="teal" />
          <StatCard icon="📋" label="My Bookings" value={myBookings.length} color="blue" />
          <StatCard
            icon="✅"
            label="Confirmed"
            value={myBookings.filter((booking) => booking.status === 'Confirmed').length}
            color="teal"
          />
          <StatCard
            icon="❌"
            label="Cancelled"
            value={myBookings.filter((booking) => booking.status === 'Cancelled').length}
            color="red"
          />
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-5">
          <h2 className="text-lg font-semibold text-gray-700 dark:text-white mb-4">
            Recent Bookings
          </h2>
          {myBookings.length === 0 ? (
            <p className="text-gray-400 text-sm">
              No bookings yet.{' '}
              <a href="/flights" className="text-teal-600 hover:underline">
                Search flights →
              </a>
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-gray-500 dark:text-gray-400 border-b dark:border-gray-700">
                    <th className="pb-2 pr-4">Flight</th>
                    <th className="pb-2 pr-4">Route</th>
                    <th className="pb-2 pr-4">Date</th>
                    <th className="pb-2 pr-4">Seat</th>
                    <th className="pb-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {myBookings.slice(0, 5).map((booking) => (
                    <tr
                      key={booking.id}
                      className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                    >
                      <td className="py-2 pr-4 font-medium text-teal-700 dark:text-teal-400">
                        {booking.flightId}
                      </td>
                      <td className="py-2 pr-4">
                        {booking.from} → {booking.to}
                      </td>
                      <td className="py-2 pr-4">{booking.date}</td>
                      <td className="py-2 pr-4">{booking.seat}</td>
                      <td className="py-2">
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                            booking.status === 'Confirmed'
                              ? 'bg-green-100 text-green-700'
                              : booking.status === 'Cancelled'
                                ? 'bg-red-100 text-red-700'
                                : 'bg-yellow-100 text-yellow-700'
                          }`}
                        >
                          {booking.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
