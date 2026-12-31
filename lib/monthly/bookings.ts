/**
 * Monthly-project seat bookings on Netlify Blobs (no database migration needed).
 * Keys: `<cohort>/seat/<userId>` for the first COHORT.seats bookings, `<cohort>/wait/<userId>` after that.
 * One booking per account. Each row also goes to Hamada's members sheet (lib/sheet.ts).
 * Only in development (next dev) does the store fall back to memory; in production a storage error is a real error, never a silent loss.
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

const ON_NETLIFY = process.env.NODE_ENV === 'production';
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

/* ---- the project's files: one link Hamada pastes on /admin/monthly, shown only to people who hold a seat ---- */
const FILES_KEY = (cohort: string) => `${cohort}/meta/files`;
const SENT_KEY = (userId: string, cohort: string) => `${cohort}/sent/${userId}`;

async function getText(k: string): Promise<string | null> {
  const s = blob();
  if (!s) return mem.get(k) ?? null;
  try { return await s.get(k); } catch (e) { if (ON_NETLIFY) throw e; return mem.get(k) ?? null; }
}
async function setText(k: string, v: string) {
  const s = blob();
  if (!s) { mem.set(k, v); return; }
  try { await s.set(k, v); } catch (e) { if (ON_NETLIFY) throw e; mem.set(k, v); }
}
export async function filesUrl(cohort = COHORT.id): Promise<string | null> {
  return (await getText(FILES_KEY(cohort))) || null;
}
export async function setFilesUrl(url: string, cohort = COHORT.id) {
  await setText(FILES_KEY(cohort), url);
}
/** invite link of the month's WhatsApp group, shown to seat holders right after booking */
export async function groupUrl(cohort = COHORT.id): Promise<string | null> {
  return (await getText(`${cohort}/meta/group`)) || null;
}
export async function setGroupUrl(url: string, cohort = COHORT.id) {
  await setText(`${cohort}/meta/group`, url);
}
/** when the WhatsApp message to this person was last opened from /admin/monthly */
export async function markSent(userId: string, cohort = COHORT.id) {
  await setText(SENT_KEY(userId, cohort), new Date().toISOString());
}
export async function sentMap(cohort = COHORT.id): Promise<Record<string, string>> {
  const ks = await keys(`${cohort}/sent/`);
  const out: Record<string, string> = {};
  for (let i = 0; i < ks.length; i += 50) await Promise.all(ks.slice(i, i + 50).map(async (k) => { out[k.split('/').pop()!] = (await getText(k)) || ''; }));
  return out;
}
