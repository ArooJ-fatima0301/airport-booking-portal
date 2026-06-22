import Layout from '../../components/Layout';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import toast, { Toaster } from 'react-hot-toast';

export default function MyBookings() {
  const { user } = useAuth();
  const { bookings, updateBookingStatus } = useAppData();
  const myBookings = bookings.filter((booking) => booking.userId === user?.id);

  const cancel = (id) => {
    updateBookingStatus(id, 'Cancelled');
    toast.success('Booking cancelled.');
  };

  return (
    <Layout>
      <Toaster />
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">My Bookings</h1>
        {myBookings.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-xl p-10 text-center">
            <p className="text-4xl mb-3">🎫</p>
            <p className="text-gray-500">No bookings yet.</p>
            <a href="/flights" className="text-teal-600 hover:underline text-sm">
              Search flights →
            </a>
          </div>
        ) : (
          <div className="space-y-4">
            {myBookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-teal-700 dark:text-teal-400">
                      {booking.flightId}
                    </span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        booking.status === 'Confirmed'
                          ? 'bg-green-100 text-green-700'
                          : booking.status === 'Cancelled'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-yellow-100 text-yellow-700'
                      }`}
                    >
                      {booking.status}
                    </span>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 font-medium">
                    {booking.from} → {booking.to}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {booking.airline} · {booking.date} · Seat {booking.seat}
                  </p>
                  <p className="text-sm font-semibold text-gray-800 dark:text-white mt-1">
                    Rs. {booking.price?.toLocaleString()}
                  </p>
                </div>
                {booking.status === 'Confirmed' && (
                  <button
                    onClick={() => cancel(booking.id)}
                    className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 px-4 py-2 rounded-lg text-sm font-medium transition"
                  >
                    Cancel Booking
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
