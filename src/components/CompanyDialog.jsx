import { useEffect, useRef, useState } from 'react';
import Status from './Status.jsx';
import { date, money } from '../lib/format.js';

export default function CompanyDialog({ company: c, onClose }) {
  const ref = useRef(null);
  const [copied, setCopied] = useState('Copy number');
  useEffect(() => { ref.current.showModal(); }, []);
  const copy = () => navigator.clipboard.writeText(c.company_number).then(() => setCopied('Copied'), () => setCopied('Copy failed'));
  const rows = [['Company number', c.company_number], ['Former name', c.old_name || 'None on record'], ['State', c.state],
    ['Incorporated', date(c.incorporated)], ['Paid-up capital', money(c.paid_up_capital_inr)]];
  return (
    <dialog ref={ref} onClose={onClose} aria-labelledby="title" className="m-auto w-[min(32rem,calc(100%-2rem))] rounded-xl p-6 shadow-xl backdrop:bg-navy/60">
      <h2 id="title" className="mb-2 text-xl font-bold text-navy">{c.name}</h2>
      <Status value={c.status} />
      <dl className="mt-4 divide-y divide-slate-200">
        {rows.map(([k, v]) => <div key={k} className="grid grid-cols-[9rem_1fr] gap-3 py-2"><dt className="text-slate-500">{k}</dt><dd className="break-words font-medium">{v}</dd></div>)}
      </dl>
      <div className="mt-5 flex justify-end gap-3">
        <button onClick={copy} className="cursor-pointer rounded-lg border border-slate-300 px-4 py-2">{copied}</button>
        <button onClick={() => ref.current.close()} className="cursor-pointer rounded-lg bg-navy px-4 py-2 text-white">Close</button>
      </div>
    </dialog>
  );
}
