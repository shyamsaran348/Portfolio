const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// '2026-08-06' -> '6 Aug 2026', '2026-12' -> 'Dec 2026', '2026' -> '2026'.
// Written by hand rather than with toLocaleDateString so the build-time render
// and the browser always produce the same text.
export const formatDate = (iso) => {
  const [year, month, day] = iso.split('-');
  if (!month) return year;
  const label = `${MONTHS[Number(month) - 1]} ${year}`;
  return day ? `${Number(day)} ${label}` : label;
};

export const yearOf = (iso) => iso.slice(0, 4);
