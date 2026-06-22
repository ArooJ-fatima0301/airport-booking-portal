import { useState } from 'react';
import Layout from '../../components/Layout';
import { useAppData } from '../../context/AppDataContext';
import toast, { Toaster } from 'react-hot-toast';

const EMPTY = {
  id: '',
  from: '',
  to: '',
  date: '',
  time: '',
  duration: '',
  price: '',
  seats: '',
  airline: '',
  status: 'On Time',
};

export default function ManageFlights() {
  const { flights, addFlight, updateFlight, deleteFlight } = useAppData();
  const [form, setForm] = useState(EMPTY);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.id || !form.from || !form.to || !form.date) {
      toast.error('Fill required fields');
      return;
    }

    const nextFlight = {
      ...form,
      price: Number(form.price),
      seats: Number(form.seats),
    };

    if (editing) {
      updateFlight(editing, nextFlight);
      toast.success('Flight updated!');
    } else {
      if (flights.find((flight) => flight.id === form.id)) {
        toast.error('Flight ID exists');
        return;
      }
      addFlight(nextFlight);
      toast.success('Flight added!');
    }

    setForm(EMPTY);
    setEditing(null);
    setShowForm(false);
  };

  const startEdit = (flight) => {
    setForm({
      ...flight,
      price: String(flight.price),
      seats: String(flight.seats),
    });
    setEditing(flight.id);
    setShowForm(true);
  };

  return (
    <Layout>
      <Toaster />
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Manage Flights</h1>
          <button
            onClick={() => {
              setForm(EMPTY);
              setEditing(null);
              setShowForm(true);
            }}
            className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
          >
            + Add Flight
          </button>
        </div>

        {showForm && (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-5">
            <h2 className="font-semibold text-gray-700 dark:text-white mb-4">
              {editing ? 'Edit Flight' : 'Add New Flight'}
            </h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { label: 'Flight ID*', key: 'id', type: 'text', placeholder: 'FL007' },
                { label: 'From*', key: 'from', type: 'text', placeholder: 'Lahore (LHE)' },
                { label: 'To*', key: 'to', type: 'text', placeholder: 'Dubai (DXB)' },
                { label: 'Date*', key: 'date', type: 'date', placeholder: '' },
                { label: 'Time', key: 'time', type: 'time', placeholder: '' },
                { label: 'Duration', key: 'duration', type: 'text', placeholder: '3h 15m' },
                { label: 'Price (Rs)', key: 'price', type: 'number', placeholder: '25000' },
                { label: 'Seats', key: 'seats', type: 'number', placeholder: '120' },
                { label: 'Airline', key: 'airline', type: 'text', placeholder: 'Emirates' },
              ].map((field) => (
                <div key={field.key}>
                  <label className="text-xs text-gray-500 block mb-1">{field.label}</label>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    value={form[field.key]}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                    className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 dark:bg-gray-700 dark:text-white"
                  />
                </div>
              ))}
              <div>
                <label className="text-xs text-gray-500 block mb-1">Status</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm dark:bg-gray-700 dark:text-white focus:outline-none"
                >
                  <option>On Time</option>
                  <option>Delayed</option>
                  <option>Cancelled</option>
                </select>
              </div>
              <div className="sm:col-span-2 lg:col-span-3 flex gap-3">
                <button
                  type="submit"
                  className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-2 rounded-lg text-sm font-medium transition"
                >
                  {editing ? 'Update' : 'Add Flight'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300 px-6 py-2 rounded-lg text-sm transition hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr className="text-left text-gray-600 dark:text-gray-300">
                {['ID', 'Route', 'Date', 'Time', 'Airline', 'Price', 'Seats', 'Status', 'Actions'].map(
                  (header) => (
                    <th key={header} className="px-4 py-3 font-medium">
                      {header}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {flights.map((flight) => (
                <tr
                  key={flight.id}
                  className="border-t dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                >
                  <td className="px-4 py-3 font-mono text-xs text-teal-700 dark:text-teal-400">
                    {flight.id}
                  </td>
                  <td className="px-4 py-3">
                    {flight.from} → {flight.to}
                  </td>
                  <td className="px-4 py-3">{flight.date}</td>
                  <td className="px-4 py-3">{flight.time}</td>
                  <td className="px-4 py-3">{flight.airline}</td>
                  <td className="px-4 py-3">Rs. {Number(flight.price).toLocaleString()}</td>
                  <td className="px-4 py-3">{flight.seats}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        flight.status === 'On Time'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}
                    >
                      {flight.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 flex gap-2">
                    <button onClick={() => startEdit(flight)} className="text-blue-600 hover:underline text-xs">
                      Edit
                    </button>
                    <button
                      onClick={() => {
                        deleteFlight(flight.id);
                        toast.success('Flight deleted.');
                      }}
                      className="text-red-600 hover:underline text-xs"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
