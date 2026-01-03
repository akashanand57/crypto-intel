export function Watchlist({ list, onAdd, onRemove }) {
  return (
    <div className="bg-slate-900 p-5 rounded-2xl">
      <h3 className="font-semibold mb-3">📌 Watchlist</h3>
      <div className="flex gap-2 mb-3">
        <input
          id="coin"
          placeholder="bitcoin"
          className="bg-slate-800 px-3 py-2 rounded-xl"
        />
        <button
          onClick={() => {
            const v = document.getElementById("coin").value;
            if (v) onAdd(v);
          }}
          className="bg-indigo-600 px-3 rounded-xl"
        >
          Add
        </button>
      </div>
      {list.map((c) => (
        <div key={c} className="flex justify-between text-sm">
          <span>{c}</span>
          <button onClick={() => onRemove(c)} className="text-red-400">
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
