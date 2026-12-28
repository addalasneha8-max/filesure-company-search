import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import Papa from 'papaparse';
import CompanyTable from './components/CompanyTable.jsx';
import CompanyDialog from './components/CompanyDialog.jsx';
import { createSearch, suggest, tokens } from './lib/search.js';

const PAGE = 25;
const params = new URLSearchParams(location.search);
const field = 'w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900';
const link = 'cursor-pointer text-brand underline';

function download(rows, filename) {
  const csv = Papa.unparse(rows, { escapeFormulae: true });
  const url = URL.createObjectURL(new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: filename });
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function App() {
  const [companies, setCompanies] = useState(null);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState(params.get('q') || '');
  const [state, setState] = useState(params.get('state') || '');
  const [status, setStatus] = useState(params.get('status') || '');
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(null);

  const load = () => {
    setError(false);
    Papa.parse(`${import.meta.env.BASE_URL}companies.csv`, {
      download: true, header: true, skipEmptyLines: true,
      complete: ({ data }) => (data[0]?.company_number ? setCompanies(data) : setError(true)),
      error: () => setError(true),
    });
  };
  useEffect(load, []);

  const search = useMemo(() => companies && createSearch(companies), [companies]);
  const twins = useMemo(() => (companies || []).reduce((t, c) => ({ ...t, [c.name]: (t[c.name] || 0) + 1 }), {}), [companies]);
  const q = useDeferredValue(query.trim().slice(0, 120));
  const matches = useMemo(() => {
    if (!search) return [];
    return q ? search(q) : [...companies].sort((a, b) => a.name.localeCompare(b.name)).map((company) => ({ company }));
  }, [search, companies, q]);
  const hits = matches.filter(({ company: c }) => (!state || c.state === state) && (!status || c.status === status));

  useEffect(() => {
    const p = new URLSearchParams(Object.entries({ q, state, status }).filter(([, v]) => v));
    history.replaceState(null, '', p.size ? `?${p}` : location.pathname);
    setPage(0);
  }, [q, state, status]);

  const pages = Math.max(1, Math.ceil(hits.length / PAGE));
  const options = (key) => [...new Set((companies || []).map((c) => c[key]))].sort();
  const reset = () => { setQuery(''); setState(''); setStatus(''); };
  const ideas = companies && q && !matches.length ? suggest(search, q) : [];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="bg-navy px-4 py-8 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-lg font-bold">FileSure</p>
          <h1 className="text-3xl font-bold">Find a company</h1>
          <p className="mb-4 mt-1 text-blue-100">Search by current name, former name or company number. Spelling mistakes are fine.</p>
          <input type="search" aria-label="Company name or number" placeholder="Company name or number" value={query}
            onChange={(e) => setQuery(e.target.value)} className={`${field} text-lg`} />
          <div className="mt-3 flex flex-wrap gap-3">
            {[['State', 'state', state, setState], ['Status', 'status', status, setStatus]].map(([label, key, value, set]) => (
              <label key={key} className="min-w-40 flex-1 text-sm sm:max-w-60">{label}
                <select value={value} onChange={(e) => set(e.target.value)} className={field}>
                  <option value="">All</option>
                  {options(key).map((o) => <option key={o}>{o}</option>)}
                </select>
              </label>
            ))}
            {(query || state || status) && <button onClick={reset} className="cursor-pointer self-end py-2.5 underline">Clear all</button>}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        {error ? (
          <p role="alert">The company list did not load. Check your connection. <button onClick={load} className={link}>Try again</button></p>
        ) : !companies ? (
          <p role="status" className="animate-pulse">Loading companies…</p>
        ) : (
          <>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <p role="status" className="text-slate-600">{hits.length} of {companies.length} companies{query.length > 120 && '. Only the first 120 characters were searched.'}</p>
              <div className="flex gap-2 text-sm font-medium">
                <button disabled={!hits.length} onClick={() => download(hits.map((h) => h.company), 'companies-results.csv')} className="cursor-pointer rounded-lg bg-brand px-3 py-2 text-white disabled:cursor-not-allowed disabled:opacity-40">Download results</button>
                <button onClick={() => download(companies, 'companies-all.csv')} className="cursor-pointer rounded-lg border border-slate-300 px-3 py-2">Download all</button>
              </div>
            </div>
            {hits.length ? (
              <>
                <div className="overflow-hidden rounded-xl border border-slate-200 shadow-sm">
                  <CompanyTable hits={hits.slice(page * PAGE, (page + 1) * PAGE)} twins={twins} onOpen={setOpen} />
                </div>
                <nav className="mt-4 flex items-center justify-center gap-4">
                  <button disabled={!page} onClick={() => setPage(page - 1)} className={`${link} disabled:opacity-30`}>Previous</button>
                  <span>Page {page + 1} of {pages}</span>
                  <button disabled={page + 1 >= pages} onClick={() => setPage(page + 1)} className={`${link} disabled:opacity-30`}>Next</button>
                </nav>
              </>
            ) : (
              <section className="rounded-xl border border-slate-200 p-6">
                {matches.length ? (
                  <><h2 className="text-lg font-bold">No matches with these filters</h2>
                    <p>{matches.length} found without them. <button onClick={() => { setState(''); setStatus(''); }} className={link}>Remove filters</button></p></>
                ) : (
                  <><h2 className="text-lg font-bold">{tokens(q).length ? 'No company found' : 'Add a distinctive word'}</h2>
                    <p className="text-slate-600">{tokens(q).length ? 'Try fewer words, a former name, or the last 6 digits of the company number.' : 'Words like “Private Limited” are too common. Type the first part of the name.'}</p>
                    {ideas.length > 0 && <p className="mt-3">Did you mean: {ideas.map((n) => <button key={n} onClick={() => setQuery(n)} className={`${link} mr-4`}>{n}</button>)}</p>}</>
                )}
              </section>
            )}
          </>
        )}
        <footer className="mt-8 text-sm text-slate-500">Take-home demo. All company data is made up.</footer>
      </main>
      {open && <CompanyDialog company={open} onClose={() => setOpen(null)} />}
    </div>
  );
}
