/** Formatting helpers ported from the design prototype. */

/** Kilometers --> "3.6 mi" (US build). */
export function mi(km: number) {
  return (Math.round(km * 0.621371 * 10) / 10).toFixed(1) + ' mi';
}

/** 12.5 --> "$12.50" */
export function money(n: number) {
  return '$' + (Math.round(n * 100) / 100).toFixed(2);
}

/** Initials from a full name: "Danial Jassim" --> "DJ". */
export function initial(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .map((x) => x[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

/** A clock time from minutes-since-midnight --> "7:42 PM". Wraps around midnight. */
export const fmtT = (minutes: number) => {
  minutes = ((Math.round(minutes) % 1440) + 1440) % 1440;
  let hour = Math.floor(minutes / 60);
  const mm = minutes % 60;
  const ap = hour >= 12 ? 'PM' : 'AM';
  hour = hour % 12 || 12;
  return hour + ':' + String(mm).padStart(2, '0') + ' ' + ap;
};

/** "7:42 PM" --> minutes since midnight. */
export const parseT = (s: string) => {
  const [hm, ap] = s.split(' ');
  let [h, m] = hm.split(':').map(Number);

  if (ap === 'PM' && h < 12) {
    h += 12;
  }
  if (ap === 'AM' && h === 12) {
    h = 0;
  }

  return h * 60 + m;
};

/** Current local time in minutes since midnight. */
export const nowMinutes = () => {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
};

/** "Good morning / afternoon / evening". */
export const greeting = (first: string) => {
  const h = new Date().getHours();
  const part = h < 5 ? 'evening' : h < 12 ? 'morning' : h < 17 ? 'afternoon' : 'evening';
  return `Good ${part}, ${first}`;
};

/** mm:ss for call timers. */
export const mmss = (n: number) => Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0');

/** "(415) 555-0132" from raw digits. */
export const phoneFmt = (d: string) => {
  return d.length > 6
    ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`
    : d.length > 3
      ? `(${d.slice(0, 3)}) ${d.slice(3)}`
      : d;
};

/** Title-case each word: "500 folsom st" --> "500 Folsom St". */
export const titleCase = (s: string) => s.replace(/\b\w/g, (c) => c.toUpperCase());

/** Compact counts: 2140 reviews --> "2.1k". */
export const compact = (n: number) => (n >= 1000 ? (n / 1000).toFixed(1) + 'k' : String(n));
