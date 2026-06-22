import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  FiHome, FiSearch, FiBookOpen, FiUsers,
  FiSettings, FiPhone, FiClipboard, FiGrid
} from 'react-icons/fi';

export default function Sidebar() {
  const { user } = useAuth();

  const passengerLinks = [
    { to: '/dashboard',   icon: <FiHome />,      label: 'Dashboard'    },
    { to: '/flights',     icon: <FiSearch />,    label: 'Search Flights'},
    { to: '/my-bookings', icon: <FiBookOpen />,  label: 'My Bookings'  },
    { to: '/profile',     icon: <FiSettings />,  label: 'Profile'      },
    { to: '/contact',     icon: <FiPhone />,     label: 'Contact'      },
  ];

  const employeeLinks = [
    { to: '/dashboard',       icon: <FiHome />,      label: 'Dashboard'       },
    { to: '/manage-bookings', icon: <FiClipboard />, label: 'Manage Bookings' },
    { to: '/profile',         icon: <FiSettings />,  label: 'Profile'         },
    { to: '/contact',         icon: <FiPhone />,     label: 'Contact'         },
  ];

  const adminLinks = [
    { to: '/admin',           icon: <FiGrid />,      label: 'Admin Dashboard' },
    { to: '/manage-flights',  icon: <FiSearch />,    label: 'Manage Flights'  },
    { to: '/manage-bookings', icon: <FiClipboard />, label: 'Manage Bookings' },
    { to: '/manage-users',    icon: <FiUsers />,     label: 'Manage Users'    },
    { to: '/profile',         icon: <FiSettings />,  label: 'Profile'         },
    { to: '/contact',         icon: <FiPhone />,     label: 'Contact'         },
  ];

  const links =
    user?.role === 'admin'    ? adminLinks :
    user?.role === 'employee' ? employeeLinks : passengerLinks;

  return (
    <aside className="w-64 min-h-screen bg-teal-800 dark:bg-teal-950 text-white flex flex-col">
      <div className="p-4 border-b border-teal-700">
        <div className="w-12 h-12 rounded-full bg-teal-500 flex items-center justify-center text-xl font-bold mx-auto">
          {user?.name?.charAt(0)}
        </div>
        <p className="text-center mt-2 text-sm font-medium">{user?.name}</p>
        <p className="text-center text-xs text-teal-300 capitalize">{user?.role}</p>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {links.map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition
              ${isActive ? 'bg-teal-500 text-white font-medium' : 'text-teal-100 hover:bg-teal-700'}`
            }
          >
            {link.icon}
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}