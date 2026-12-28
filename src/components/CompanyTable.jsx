import Status from './Status.jsx';
import { date } from '../lib/format.js';

// A table on desktop; each row becomes a card on phones.
export default function CompanyTable({ hits, twins, onOpen }) {
  return (
    <table className="block w-full text-left text-sm md:table">
      <thead className="hidden bg-slate-50 text-slate-600 md:table-header-group">
        <tr>{['Company', 'Company number', 'State', 'Incorporated', 'Status'].map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr>
      </thead>
      <tbody className="block md:table-row-group">
        {hits.map(({ company: c, via }) => (
          <tr key={c.company_number} className="block border-t border-slate-200 p-4 hover:bg-blue-50/50 md:table-row md:p-0">
            <td className="block md:table-cell md:px-4 md:py-3">
              <button onClick={() => onOpen(c)} className="cursor-pointer text-left text-base font-semibold text-brand hover:underline">{c.name}</button>
              {c.old_name && <p className="text-slate-600">{via === 'old' ? 'Matched former name: ' : 'Formerly '}{c.old_name}</p>}
              {twins[c.name] > 1 && <p className="text-xs text-amber-800">{twins[c.name]} companies share this name</p>}
            </td>
            <td className="block pt-1 tabular-nums md:table-cell md:px-4">{c.company_number}</td>
            <td className="mr-3 inline-block md:table-cell md:px-4">{c.state}</td>
            <td className="mr-3 inline-block md:table-cell md:px-4"><span className="md:hidden">Inc. </span>{date(c.incorporated)}</td>
            <td className="inline-block md:table-cell md:px-4"><Status value={c.status} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
