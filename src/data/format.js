const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// 8500 -> "BDT 8,500"
export function formatBDT(amount) {
  const n = Number(amount);
  if (amount === '' || amount === null || !Number.isFinite(n)) return 'BDT —';
  return `BDT ${n.toLocaleString('en-US')}`;
}

// "2026-11-14" -> "14 Nov 2026". Parsed by hand so the timezone cannot shift the day.
export function formatDate(iso) {
  if (!iso) return '—';
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

// "15:42" -> "3:42 PM"
export function formatTime(hhmm) {
  if (!hhmm) return '—';
  const [h, min] = hhmm.split(':').map(Number);
  if (Number.isNaN(h) || Number.isNaN(min)) return hhmm;
  const suffix = h >= 12 ? 'PM' : 'AM';
  return `${h % 12 === 0 ? 12 : h % 12}:${String(min).padStart(2, '0')} ${suffix}`;
}
