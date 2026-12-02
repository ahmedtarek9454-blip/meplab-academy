import { SHOW_PRICES } from '@/lib/features';

/**
 * Selling prices. A course listed here shows its price (even while other prices stay hidden)
 * and is charged at the discounted amount on checkout.
 * Hamada, 29 Nov 2026: Revit Mechanical diploma = 1200 EGP, 30% off → 840 EGP.
 * Hamada, 2 Dec 2026: HVAC Load Estimation = 600 EGP, 50% off → 300 EGP.
 *   list  = the price before the discount (overrides the database price)
 *   pct   = discount percent (0 = no discount)
 *   until = optional last day of the offer, YYYY-MM-DD (Cairo); after it the list price applies
 */
export const PROMOS: Record<string, { list: number; pct: number; until?: string }> = {
  'revit-mechanical': { list: 1200, pct: 30 },
  'hvac-load-estimation': { list: 600, pct: 50 }
};

/** Payment accounts shown at checkout (Hamada, 29 Nov 2026). */
export const PAY_INSTAPAY = '01141683954';
export const PAY_VODAFONE_CASH = '01004046396';

function activePromo(slug: string) {
  const p = PROMOS[slug];
  if (!p) return null;
  if (p.until) {
    const today = new Date(Date.now() + 2 * 3600_000).toISOString().slice(0, 10); // Cairo date
    if (today > p.until) return { ...p, pct: 0 };
  }
  return p;
}

export type Price = { list: number; final: number; pct: number; until?: string };

/** The amount a student pays for a course, and the list price to show struck through. */
export function priceOf(c: { slug: string; price_egp: number }): Price {
  const p = activePromo(c.slug);
  const list = p ? p.list : Number(c.price_egp) || 0;
  const pct = p ? p.pct : 0;
  const final = pct ? Math.round((list * (100 - pct)) / 100) : list;
  return { list, final, pct, until: p?.until };
}

/** Prices stay hidden site-wide until NEXT_PUBLIC_SHOW_PRICES=1, except for courses that are on sale here. */
export function priceVisible(c: { slug: string; status?: string | null }) {
  if (c.status === 'soon') return false;
  return SHOW_PRICES || !!PROMOS[c.slug];
}

export const fmt = (n: number) => Number(n).toLocaleString('en-US');
