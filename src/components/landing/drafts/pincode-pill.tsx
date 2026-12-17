'use client';

import { useId } from 'react';
import { Loader2, MapPin, Search } from 'lucide-react';
import { PincodeAnswer, usePincode } from '@/components/pincode-check';

/** The wide field a marketplace gives to search. Two jars need no search; "will it reach me?" does. */
export function PincodePill({ className = '' }: { className?: string }) {
  const { code, type, answer, check } = usePincode();
  const id = useId();
  const checking = answer.kind === 'checking';
  return (
    <form onSubmit={check} noValidate className={`relative ${className}`}>
      <label htmlFor={id} className="sr-only">
        Check delivery to your pincode
      </label>
      <MapPin aria-hidden className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-ink-muted" />
      <input
        id={id}
        inputMode="numeric"
        autoComplete="postal-code"
        maxLength={6}
        placeholder="Will it reach me? Enter pincode"
        value={code}
        onChange={(e) => type(e.target.value)}
        aria-describedby={`${id}-answer`}
        className="h-[3.25rem] w-full rounded-full bg-paper-2 pr-16 pl-13 text-base tabular-nums outline-none placeholder:text-ink-muted focus-visible:ring-2 focus-visible:ring-scene"
      />
      <button
        type="submit"
        disabled={checking}
        aria-label="Check pincode"
        className="absolute top-1 right-1 flex size-11 items-center justify-center rounded-full bg-scene text-on-scene"
      >
        {checking ? <Loader2 className="size-5 animate-spin" aria-hidden /> : <Search className="size-5" aria-hidden />}
      </button>
      <p
        id={`${id}-answer`}
        aria-live="polite"
        className="z-20 rounded-2xl text-[0.95rem] font-medium not-empty:mt-2 not-empty:bg-scene not-empty:px-5 not-empty:py-3 not-empty:text-on-scene lg:absolute lg:inset-x-0 lg:top-full"
      >
        <PincodeAnswer answer={answer} />
      </p>
    </form>
  );
}
