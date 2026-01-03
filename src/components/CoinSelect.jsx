export function CoinSelect({ label, value, onChange, coins }) {
return (
<div className="flex flex-col gap-1">
<label className="text-xs text-slate-400">{label}</label>
<select
value={value}
onChange={(e) => onChange(e.target.value)}
className="bg-slate-800 px-3 py-2 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
>
{coins.map(c => (
<option key={c.id} value={c.id}>{c.name}</option>
))}
</select>
</div>
);
}