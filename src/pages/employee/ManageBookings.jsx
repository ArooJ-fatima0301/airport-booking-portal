import Layout from '../../components/Layout';
import { useAppData } from '../../context/AppDataContext';
import toast, { Toaster } from 'react-hot-toast';

const STATUSES = ['Confirmed', 'Pending', 'Cancelled', 'Boarded'];

export default function ManageBookings() {
  const { bookings, updateBookingStatus } = useAppData();

  const updateStatus = (id, status) => {
    updateBookingStatus(id, status);
    toast.success(`Status updated to ${status}`);
  };

  return (
    <Layout>
      <Toaster />
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Manage Bookings</h1>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr className="text-left text-gray-600 dark:text-gray-300">
                {['Booking ID', 'Flight', 'Route', 'Date', 'Seat', 'Status', 'Update'].map((header) => (
                  <th key={header} className="px-4 py-3 font-medium">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bookings.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-gray-400">
                    No bookings found.
                  </td>
                </tr>
              ) : (
                bookings.map((booking) => (
                  <tr
                    key={booking.id}
                    className="border-t dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                  >
                    <td className="px-4 py-3 font-mono text-xs text-teal-700 dark:text-teal-400">
                      {booking.id}
                    </td>
                    <td className="px-4 py-3 font-medium">{booking.flightId}</td>
                    <td className="px-4 py-3">
                      {booking.from} → {booking.to}
                    </td>
                    <td className="px-4 py-3">{booking.date}</td>
                    <td className="px-4 py-3">{booking.seat}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          booking.status === 'Confirmed'
                            ? 'bg-green-100 text-green-700'
                            : booking.status === 'Cancelled'
                              ? 'bg-red-100 text-red-700'
                              : booking.status === 'Boarded'
                                ? 'bg-blue-100 text-blue-700'
                                : 'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        {booking.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={booking.status}
                        onChange={(e) => updateStatus(booking.id, e.target.value)}
                        className="border border-gray-300 dark:border-gray-600 rounded-lg px-2 py-1 text-xs dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                      >
                        {STATUSES.map((status) => (
                          <option key={status}>{status}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
