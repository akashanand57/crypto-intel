import {
LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from 'recharts';


export function AdvancedChart({ data, primary, secondary }) {
return (
<div className="bg-slate-900 p-5 rounded-2xl shadow-xl">
<ResponsiveContainer width="100%" height={420}>
<LineChart data={data}>
<CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
<XAxis dataKey="time" stroke="#94a3b8" />
<YAxis stroke="#94a3b8" tickFormatter={(v) => `${v.toFixed(1)}%`} />
<Tooltip
contentStyle={{ background: '#020617', borderRadius: 12, border: 'none' }}
formatter={(v) => `${v.toFixed(2)}%`}
/>
<Line dataKey={primary} strokeWidth={2.5} dot={false} />
<Line dataKey={secondary} strokeWidth={2.5} dot={false} />
</LineChart>
</ResponsiveContainer>
</div>
);
}