export function TimeframeToggle({ value, onChange }) {
const frames = [1, 7, 30, 90];
return (
<div className="flex gap-2">
{frames.map(f => (
<button
key={f}
onClick={() => onChange(f)}
className={`px-4 py-2 rounded-xl text-sm transition ${
value === f ? 'bg-indigo-600' : 'bg-slate-800 hover:bg-slate-700'
}`}
>
{f}D
</button>
))}
</div>
);
}