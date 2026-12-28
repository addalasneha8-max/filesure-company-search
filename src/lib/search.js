import Fuse from 'fuse.js';

// Legal words are in almost every name, so they are ignored (typos too: "limted", "privte").
const LEGAL = /^(p|pvt|ltd|llp|private|privte|pvate|limited|limted|limitd)$/;
export const tokens = (text) =>
  text.toLowerCase().replace(/&/g, ' and ').split(/[^a-z0-9]+/).filter((w) => w && !LEGAL.test(w));

export function createSearch(companies) {
  const docs = companies.map((c) => ({ c, name: tokens(c.name).join(' '), old: tokens(c.old_name).join(' ') }));
  const index = (key, threshold) =>
    new Fuse(docs, { keys: [key], includeScore: true, ignoreLocation: true, ignoreFieldNorm: true, threshold });
  const fields = ['name', 'old'].map((key) => ({ key, fuzzy: index(key, 0.34), exact: index(key, 0) }));
  const numbers = index('c.company_number', 0.1);

  // Returns [{ company, via, score }]. Lower score is better.
  return function search(query) {
    const compact = query.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (/^([UL]\d{3}[A-Z0-9]*|\d{4,})$/.test(compact)) {
      let hits = docs.filter((d) => d.c.company_number.includes(compact)).map((d) => ({ item: d, score: 0 }));
      if (!hits.length && compact.length >= 18) hits = numbers.search(compact.slice(0, 32));
      return hits.map((h) => ({ company: h.item.c, via: 'number', score: h.score }));
    }
    const words = tokens(query).slice(0, 8);
    if (!words.length) return [];
    const best = new Map();
    for (const { key, fuzzy, exact } of fields) {
      let found = null; // every typed word must match
      for (const word of words) {
        const next = new Map();
        for (const { item, score } of (word.length < 4 ? exact : fuzzy).search(word)) {
          const whole = item[key].split(' ').includes(word);
          const total = found ? found.get(item) : 0;
          if (total !== undefined) next.set(item, total + (whole ? 0 : score + 0.01));
        }
        found = next;
      }
      for (const [item, total] of found) {
        const score = total / words.length + (key === 'old' ? 0.02 : 0);
        if (!best.has(item) || score < best.get(item).score)
          best.set(item, { company: item.c, via: key, score });
      }
    }
    return [...best.values()].sort(
      (a, b) => a.score - b.score || (b.company.status === 'Active') - (a.company.status === 'Active') ||
        a.company.name.localeCompare(b.company.name));
  };
}

// "Did you mean": names that match any single word, used when nothing matches.
export function suggest(search, query) {
  const names = tokens(query).filter((w) => w.length > 3).flatMap((w) => search(w).map((h) => h.company.name));
  return [...new Set(names)].slice(0, 3);
}
