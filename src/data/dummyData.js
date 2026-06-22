export const USERS = [
  { id: 1, name: 'Ahmed Khan', email: 'passenger@demo.com', password: '123456', role: 'passenger' },
  { id: 2, name: 'Sara Ali',   email: 'employee@demo.com',  password: '123456', role: 'employee'  },
  { id: 3, name: 'Admin User', email: 'admin@demo.com',     password: '123456', role: 'admin'     },
];

export const FLIGHTS = [
  { id: 'FL001', from: 'Lahore (LHE)',  to: 'Karachi (KHI)',  date: '2025-08-10', time: '08:00', duration: '1h 45m', price: 8500,  seats: 120, airline: 'PIA',         status: 'On Time'  },
  { id: 'FL002', from: 'Karachi (KHI)', to: 'Dubai (DXB)',    date: '2025-08-11', time: '14:30', duration: '3h 00m', price: 25000, seats: 80,  airline: 'Emirates',    status: 'On Time'  },
  { id: 'FL003', from: 'Islamabad (ISB)',to: 'London (LHR)',   date: '2025-08-12', time: '22:00', duration: '8h 30m', price: 95000, seats: 200, airline: 'British Air', status: 'Delayed'  },
  { id: 'FL004', from: 'Lahore (LHE)',  to: 'Dubai (DXB)',    date: '2025-08-13', time: '06:00', duration: '3h 15m', price: 27000, seats: 60,  airline: 'Flydubai',    status: 'On Time'  },
  { id: 'FL005', from: 'Karachi (KHI)', to: 'Istanbul (IST)', date: '2025-08-14', time: '18:00', duration: '5h 45m', price: 55000, seats: 150, airline: 'Turkish Air', status: 'On Time'  },
  { id: 'FL006', from: 'Islamabad (ISB)',to: 'Toronto (YYZ)', date: '2025-08-15', time: '23:00', duration: '14h 00m',price: 145000,seats: 90,  airline: 'Air Canada',  status: 'On Time'  },
];

export const BOOKINGS_KEY   = 'abp_bookings';
export const USERS_KEY      = 'abp_users';
export const FLIGHTS_KEY    = 'abp_flights';
export const THEME_KEY      = 'abp_theme';
export const AUTH_KEY       = 'abp_auth';

export const DEFAULT_USERS = USERS;
export const DEFAULT_FLIGHTS = FLIGHTS;
export const DEFAULT_BOOKINGS = [];
