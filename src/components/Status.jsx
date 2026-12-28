const colors = {
  Active: 'bg-emerald-100 text-emerald-800',
  'Under Liquidation': 'bg-amber-100 text-amber-900',
  'Strike Off': 'bg-red-100 text-red-800',
};
export default function Status({ value }) {
  return <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ${colors[value] || 'bg-slate-200 text-slate-700'}`}>{value}</span>;
}
