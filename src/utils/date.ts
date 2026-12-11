const pad = (n: number) => String(n).padStart(2, "0");

// "YYYY-MM-DD" in the phone's own time zone. The same format as the data, so strings compare correctly.
// (toISOString would give the UTC date: in Sweden "yesterday" between midnight and 01:00/02:00.)
export const toDay = (d: Date = new Date()) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export const today = () => toDay();

// "YYYY-MM-DD" for the day `days` days after `date`.
// Built from local midnight, so daylight-saving changes can't shift it a day.
export const addDays = (date: string, days: number) => {
  const [y, m, d] = date.split("-").map(Number);
  return toDay(new Date(y, m - 1, d + days));
};
