export function KPI({ title, value, trend }) {
return (
<div className="bg-gradient-to-br from-slate-900 to-slate-800 p-5 rounded-2xl shadow-lg">
<p className="text-xs text-slate-400">{title}</p>
<p className="text-2xl font-semibold mt-1">{value}</p>
{trend && (
<p className={`text-sm mt-1 ${trend > 0 ? 'text-green-400' : 'text-red-400'}`}>
{trend > 0 ? '▲' : '▼'} {Math.abs(trend).toFixed(2)}%
</p>
)}
</div>
);
}