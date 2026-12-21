/**
 * Monthly-project seat bookings on Netlify Blobs (no database migration needed).
 * Keys: `<cohort>/seat/<userId>` for the first COHORT.seats bookings, `<cohort>/wait/<userId>` after that.
 * One booking per account. Each row also goes to Hamada's members sheet (lib/sheet.ts).
 * Off Netlify (local dev) the store falls back to memory so the page can be tried; on Netlify errors are real.
 */
import { getStore } from '@netlify/blobs';
import { COHORT } from '@/lib/data/monthlyProject';

export type BookingStatus = 'seat' | 'wait';
export type Booking = {
  user_id: string;
  email: string;
  name: string | null;
  whatsapp: string | null;
  university: string | null;
  grad_year: number | null;
  department: string | null;
  source: string;
  status: BookingStatus;
  n: number; // order of arrival inside its list (seat 1..100, waiting list 1..)
  created_at: string;
};

const ON_NETLIFY = !!(process.env.NETLIFY || process.env.NETLIFY_BLOBS_CONTEXT || process.env.CONTEXT);
const mem = new Map<string, string>();

function blob() {
  try { return getStore({ name: 'monthly-bookings', consistency: 'strong' }); } catch (e) { if (ON_NETLIFY) throw e; return null; }
}

async function getJSON(key: string): Promise<Booking | null> {
  const s = blob();
  if (!s) { const v = mem.get(key); return v ? JSON.parse(v) : null; }
  try { return (await s.get(key, { type: 'json' })) as Booking | null; } catch (e) { if (ON_NETLIFY) throw e; const v = mem.get(key); return v ? JSON.parse(v) : null; }
}
async function setJSON(key: string, row: Booking) {
  const s = blob();
  if (!s) { mem.set(key, JSON.stringify(row)); return; }
  try { await s.setJSON(key, row); } catch (e) { if (ON_NETLIFY) throw e; mem.set(key, JSON.stringify(row)); }
}
async function keys(prefix: string): Promise<string[]> {
  const s = blob();
  const fromMem = () => [...mem.keys()].filter((k) => k.startsWith(prefix));
  if (!s) return fromMem();
  try {
    const out: string[] = [];
    for await (const page of s.list({ prefix, paginate: true })) out.push(...page.blobs.map((b) => b.key));
    return out;
  } catch (e) { if (ON_NETLIFY) throw e; return fromMem(); }
}

const key = (status: BookingStatus, userId: string, cohort = COHORT.id) => `${cohort}/${status}/${userId}`;

export async function seatsTaken(cohort = COHORT.id) {
  return (await keys(`${cohort}/seat/`)).length;
}

export async function myBooking(userId: string, cohort = COHORT.id): Promise<Booking | null> {
  return (await getJSON(key('seat', userId, cohort))) || (await getJSON(key('wait', userId, cohort)));
}

/** books a seat if one is left, otherwise a place on the waiting list; a second call returns the first booking */
export async function book(row: Omit<Booking, 'status' | 'n' | 'created_at'>, cohort = COHORT.id): Promise<Booking> {
  const had = await myBooking(row.user_id, cohort);
  if (had) return had;
  const taken = await seatsTaken(cohort);
  const status: BookingStatus = taken < COHORT.seats ? 'seat' : 'wait';
  const n = status === 'seat' ? taken + 1 : (await keys(`${cohort}/wait/`)).length + 1;
  const b: Booking = { ...row, status, n, created_at: new Date().toISOString() };
  await setJSON(key(status, row.user_id, cohort), b);
  return b;
}

/** every booking of the cohort, seats first then the waiting list, each in order of arrival */
export async function allBookings(cohort = COHORT.id): Promise<Booking[]> {
  const read = async (status: BookingStatus) => {
    const ks = await keys(`${cohort}/${status}/`);
    const rows: Booking[] = [];
    for (let i = 0; i < ks.length; i += 50) rows.push(...((await Promise.all(ks.slice(i, i + 50).map((k) => getJSON(k)))).filter(Boolean) as Booking[]));
    return rows.sort((a, b) => a.created_at.localeCompare(b.created_at));
  };
  return [...(await read('seat')), ...(await read('wait'))];
}
