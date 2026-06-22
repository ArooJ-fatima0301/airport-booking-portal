import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute';

import Login       from '../pages/auth/Login';
import Register    from '../pages/auth/Register';
import Dashboard   from '../pages/Dashboard';
import SearchFlights from '../pages/passenger/SearchFlights';
import MyBookings  from '../pages/passenger/MyBookings';
import ManageBookings from '../pages/employee/ManageBookings';
import AdminDashboard from '../pages/admin/AdminDashboard';
import ManageFlights  from '../pages/admin/ManageFlights';
import ManageUsers    from '../pages/admin/ManageUsers';
import Profile     from '../pages/Profile';
import Contact     from '../pages/Contact';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/"        element={<Navigate to="/login" />} />
      <Route path="/login"   element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Shared pages */}
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/profile"   element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      <Route path="/contact"   element={<ProtectedRoute><Contact /></ProtectedRoute>} />

      {/* Passenger */}
      <Route path="/flights"   element={<ProtectedRoute allowedRoles={['passenger']}><SearchFlights /></ProtectedRoute>} />
      <Route path="/my-bookings" element={<ProtectedRoute allowedRoles={['passenger']}><MyBookings /></ProtectedRoute>} />

      {/* Employee */}
      <Route path="/manage-bookings" element={<ProtectedRoute allowedRoles={['employee','admin']}><ManageBookings /></ProtectedRoute>} />

      {/* Admin */}
      <Route path="/admin"          element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} />
      <Route path="/manage-flights" element={<ProtectedRoute allowedRoles={['admin']}><ManageFlights /></ProtectedRoute>} />
      <Route path="/manage-users"   element={<ProtectedRoute allowedRoles={['admin']}><ManageUsers /></ProtectedRoute>} />
    </Routes>
  );
}