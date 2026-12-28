export const money = (v) => {
  const n = Number(v);
  return n >= 1e7 ? `₹${+(n / 1e7).toFixed(2)} crore` : `₹${+(n / 1e5).toFixed(2)} lakh`;
};
export const date = (v) =>
  new Date(v).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
