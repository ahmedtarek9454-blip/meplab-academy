import Link from 'next/link';
import type { Gate } from '@/lib/auth';

/**
 * Public side of a members' service: visitors read what the tool does and see a sample;
 * "start" goes to the short sign-up (or to the one-time details step) and comes back to the tool.
 */
type G = NonNullable<Gate>;

export function startLabel(gate: G, ar: boolean, verb?: { ar: string; en: string }) {
  if (gate.kind === 'incomplete') return ar ? 'كمّل بياناتك وابدأ' : 'Finish your details and start';
  return verb ? (ar ? verb.ar : verb.en) : ar ? 'اعمل حساب مجاني وابدأ' : 'Create a free account and start';
}

export function StartButton({ gate, ar, verb, className = 'btn-red px-6 py-3.5 text-base' }: { gate: G; ar: boolean; verb?: { ar: string; en: string }; className?: string }) {
  return <Link href={gate.href} className={className}>{startLabel(gate, ar, verb)}</Link>;
}

export function LoginLink({ gate, ar }: { gate: G; ar: boolean }) {
  if (gate.kind !== 'guest') return null;
  return <Link href={gate.login} className="text-base font-bold text-brand-blue underline underline-offset-4">{ar ? 'عندي حساب' : 'I have an account'}</Link>;
}

/** closing box of a public service page */
export function StartGate({ gate, ar, title, verb }: { gate: G; ar: boolean; title: string; verb?: { ar: string; en: string } }) {
  return (
    <section className="container-x pb-4 pt-14 md:pt-16">
      <div className="flex flex-col items-start justify-between gap-6 rounded-[3px] border-[1.5px] border-ink p-6 md:flex-row md:items-center md:p-10">
        <div>
          <h2 className="display text-[1.75rem] leading-tight md:text-[2.25rem]">{title}</h2>
          <p className="mt-2 text-lg leading-8 text-ink-soft">
            {gate.kind === 'guest'
              ? (ar ? 'الحساب مجاني، وبيتعمل بالاسم والإيميل والباسورد' : 'The account is free: name, e-mail and password')
              : (ar ? 'فاضل الواتساب والقسم والجامعة وسنة التخرج، مرة واحدة بس' : 'WhatsApp, department, university and graduation year are left, asked once')}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <StartButton gate={gate} ar={ar} verb={verb} />
          <LoginLink gate={gate} ar={ar} />
        </div>
      </div>
    </section>
  );
}

export function Checks({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 text-lg">
      {items.map((x) => (
        <li key={x} className="flex gap-3">
          <svg viewBox="0 0 20 20" className="mt-1.5 h-5 w-5 shrink-0" aria-hidden><path d="M3 11l4 4l10 -11" fill="none" stroke="#D7263D" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <span>{x}</span>
        </li>
      ))}
    </ul>
  );
}

/** numbered sequence, same form as "how you learn" on the home page */
export function Steps({ items }: { items: [string, string][] }) {
  return (
    <ol className="mt-8 grid border-t-[1.5px] border-ink md:grid-cols-3">
      {items.map(([h, d], i) => (
        <li key={h} className="border-b border-line py-6 md:border-b-0 md:border-e md:px-6 md:first:ps-0 md:last:border-e-0">
          <span className="font-hand text-[2.6rem] font-bold leading-none text-brand-red">{i + 1}</span>
          <h3 className="mt-2 text-xl font-bold">{h}</h3>
          <p className="mt-1 leading-7 text-ink-soft">{d}</p>
        </li>
      ))}
    </ol>
  );
}
