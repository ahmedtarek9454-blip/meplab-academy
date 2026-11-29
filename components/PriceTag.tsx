import { fmt, priceOf } from '@/lib/pricing';

/** Price with the pre-discount amount struck through. Sizes match the old plain price on each surface. */
export default function PriceTag({ c, egp, size = 'md', locale = 'ar' }: { c: any; egp: string; size?: 'sm' | 'md' | 'lg'; locale?: string }) {
  const p = priceOf(c);
  const big = size === 'lg' ? 'text-[2.25rem]' : size === 'md' ? 'text-[1.75rem]' : 'text-xl';
  const ar = locale === 'ar';
  return (
    <span className="inline-flex flex-col items-start gap-1">
      <span className="inline-flex items-baseline gap-2">
        <span className={`font-display ${big} font-bold leading-none text-ink`}>{fmt(p.final)} <span className="font-sans text-base font-medium text-ink-mute">{egp}</span></span>
        {p.pct > 0 && <s className="text-base font-semibold text-ink-mute decoration-brand-red decoration-2">{fmt(p.list)}</s>}
      </span>
      {p.pct > 0 && size !== 'sm' && (
        <span className="rounded-[3px] bg-brand-red px-2 py-0.5 text-[13px] font-bold text-white">
          {ar ? `خصم ${p.pct}%` : `${p.pct}% off`}{p.until ? (ar ? ` لحد ${p.until}` : ` until ${p.until}`) : ''}
        </span>
      )}
    </span>
  );
}
