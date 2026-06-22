export default function StatCard({ icon, label, value, color = 'teal' }) {
  const colors = {
    teal:   'bg-teal-50  dark:bg-teal-900  text-teal-700  dark:text-teal-200',
    blue:   'bg-blue-50  dark:bg-blue-900  text-blue-700  dark:text-blue-200',
    amber:  'bg-amber-50 dark:bg-amber-900 text-amber-700 dark:text-amber-200',
    red:    'bg-red-50   dark:bg-red-900   text-red-700   dark:text-red-200',
  };
  return (
    <div className={`rounded-xl p-5 ${colors[color]} flex items-center gap-4`}>
      <div className="text-3xl">{icon}</div>
      <div>
        <p className="text-2xl font-bold">{value}</p>
        <p className="text-sm opacity-75">{label}</p>
      </div>
    </div>
  );
}