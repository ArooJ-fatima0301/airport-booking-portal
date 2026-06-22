// Simple 6x5 seat grid (rows A-E, cols 1-6)
const ROWS = ['A','B','C','D','E'];
const COLS = [1,2,3,4,5,6];

// Some seats pre-booked as demo
const TAKEN = ['A2','B4','C1','C5','D3','E6'];

export default function SeatSelector({ selected, onSelect }) {
  return (
    <div>
      <div className="flex gap-4 justify-center text-xs text-gray-500 mb-3">
        <span className="flex items-center gap-1"><span className="w-4 h-4 bg-gray-200 rounded inline-block"></span> Taken</span>
        <span className="flex items-center gap-1"><span className="w-4 h-4 bg-teal-500 rounded inline-block"></span> Selected</span>
        <span className="flex items-center gap-1"><span className="w-4 h-4 bg-white border border-gray-300 rounded inline-block"></span> Available</span>
      </div>
      <div className="overflow-x-auto">
        <table className="mx-auto">
          <thead>
            <tr>
              <th className="w-8 text-xs text-gray-400"></th>
              {COLS.map(c => <th key={c} className="w-9 text-xs text-gray-400 pb-1">{c}</th>)}
            </tr>
          </thead>
          <tbody>
            {ROWS.map(row => (
              <tr key={row}>
                <td className="text-xs text-gray-400 pr-1 text-right">{row}</td>
                {COLS.map(col => {
                  const seat = `${row}${col}`;
                  const taken = TAKEN.includes(seat);
                  const active = selected === seat;
                  return (
                    <td key={col} className="p-0.5">
                      <button
                        disabled={taken}
                        onClick={() => onSelect(seat)}
                        className={`w-8 h-8 rounded text-xs font-medium transition
                          ${taken   ? 'bg-gray-200 dark:bg-gray-600 text-gray-400 cursor-not-allowed' :
                            active  ? 'bg-teal-500 text-white' :
                            'bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-500 hover:bg-teal-100 dark:hover:bg-teal-900'
                          }`}
                      >
                        {seat}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}