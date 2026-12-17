'use client';

import { useId, useState } from 'react';
import { Loader2 } from 'lucide-react';

type Answer =
  | { kind: 'idle' }
  | { kind: 'checking' }
  | { kind: 'yes'; place: string }
  | { kind: 'unknown'; place: string }
  | { kind: 'no'; place: string }
  | { kind: 'error'; message: string };

/**
 * "Will it reach me?" answered before checkout, against the same /api/pincode
 * route the checkout form uses. A courier outage answers "we'll confirm at
 * checkout", never "no": only an explicit courier refusal says we can't deliver.
 */
export function usePincode() {
  const [code, setCode] = useState('');
  const [answer, setAnswer] = useState<Answer>({ kind: 'idle' });
  const valid = /^[1-9][0-9]{5}$/.test(code);

  async function check(e: React.FormEvent) {
    e.preventDefault();
    if (!valid) {
      setAnswer({ kind: 'error', message: 'Enter a 6-digit pincode.' });
      return;
    }
    setAnswer({ kind: 'checking' });
    try {
      const res = await fetch(`/api/pincode?code=${code}`);
      // The route's own outage message asks for a city and state, which only the checkout form has.
      if (res.status >= 500) throw new Error('lookup unavailable');
      const data = await res.json();
      if (!data.ok) {
        setAnswer({ kind: 'error', message: data.error ?? "Couldn't check that pincode." });
        return;
      }
      const place = `${data.city}, ${data.state}`;
      setAnswer(
        data.serviceable === true
          ? { kind: 'yes', place }
          : data.serviceable === false
            ? { kind: 'no', place }
            : { kind: 'unknown', place },
      );
    } catch {
      setAnswer({
        kind: 'error',
        message: "Couldn't check right now. You can still order; we confirm delivery at checkout.",
      });
    }
  }

  function type(value: string) {
    setCode(value.replace(/\D/g, ''));
    if (answer.kind !== 'checking') setAnswer({ kind: 'idle' });
  }

  return { code, type, answer, check };
}

export function PincodeAnswer({ answer }: { answer: Answer }) {
  return (
    <>
      {answer.kind === 'yes' && <>Delivers to {answer.place}.</>}
      {answer.kind === 'unknown' && <>{answer.place}. We confirm the courier at checkout.</>}
      {answer.kind === 'no' && <>We can&apos;t deliver to {answer.place} yet.</>}
      {answer.kind === 'error' && answer.message}
    </>
  );
}

/** The boxed form of the check, for a buy panel or a delivery section. */
export function PincodeCheck({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const { code, type, answer, check } = usePincode();
  const id = useId();

  const field =
    tone === 'dark'
      ? 'bg-on-scene/10 text-on-scene placeholder:text-on-scene-muted'
      : 'bg-paper-2 text-ink placeholder:text-ink-muted';

  return (
    <form onSubmit={check} noValidate>
      <label htmlFor={id} className="text-sm font-medium">
        Check delivery to your pincode
      </label>
      <div className="mt-2 flex gap-2">
        <input
          id={id}
          inputMode="numeric"
          autoComplete="postal-code"
          maxLength={6}
          placeholder="e.g. 342001"
          value={code}
          onChange={(e) => type(e.target.value)}
          aria-describedby={`${id}-answer`}
          className={`h-12 w-full min-w-0 rounded-xl px-4 text-base tabular-nums outline-none focus-visible:ring-2 focus-visible:ring-ink ${field}`}
        />
        <button
          type="submit"
          disabled={answer.kind === 'checking'}
          className={`flex h-12 shrink-0 items-center gap-2 rounded-xl px-5 font-semibold ${
            tone === 'dark' ? 'bg-act text-on-act' : 'bg-ink text-paper'
          }`}
        >
          {answer.kind === 'checking' && <Loader2 className="size-4 animate-spin" aria-hidden />}
          Check
        </button>
      </div>
      <p id={`${id}-answer`} aria-live="polite" className="mt-2 min-h-6 text-sm">
        <PincodeAnswer answer={answer} />
      </p>
    </form>
  );
}
