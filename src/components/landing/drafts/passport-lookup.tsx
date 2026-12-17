'use client';

import { useState } from 'react';

/* Sample batches until the admin records them; the lookup reads a table then. */
const BATCHES: Record<string, { sealed: string; curd: string; flame: string; jars: number; grain: string }> = {
  '045': { sealed: '6 December', curd: '6 matkas, set overnight', flame: '5 hours', jars: 52, grain: 'Fine danedar' },
  '046': { sealed: '9 December', curd: '6 matkas, set overnight', flame: '5½ hours', jars: 48, grain: 'Coarse danedar' },
  '047': { sealed: '12 December', curd: '7 matkas, set overnight', flame: '5 hours', jars: 50, grain: 'Fine danedar' },
};

/** D: type the batch number on your jar's label and open its passport. */
export function PassportLookup({ dark = false }: { dark?: boolean }) {
  const [value, setValue] = useState('047');
  const [shown, setShown] = useState<string | null>(null);
  const batch = shown ? BATCHES[shown.padStart(3, '0')] : null;

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setShown(value.trim());
        }}
        className="flex flex-wrap gap-2"
      >
        <label htmlFor="batch-no" className="sr-only">
          Batch number on your jar
        </label>
        <input
          id="batch-no"
          inputMode="numeric"
          maxLength={4}
          value={value}
          onChange={(e) => setValue(e.target.value.replace(/\D/g, ''))}
          placeholder="Batch number on your jar"
          className={`h-14 min-w-0 flex-1 rounded-lg border-[1.5px] px-4 text-lg tabular-nums outline-none focus-visible:ring-2 ${
            dark ? 'border-on-scene/50 bg-transparent text-on-scene focus-visible:ring-on-scene' : 'border-ink bg-paper-2 focus-visible:ring-ink'
          }`}
        />
        <button type="submit" className={`h-14 rounded-lg px-6 font-medium ${dark ? 'bg-on-scene text-scene' : 'bg-ink text-paper'}`}>
          Open passport
        </button>
      </form>

      <div aria-live="polite">
        {shown !== null &&
          (batch ? (
            <dl className={`passport-card mt-5 grid grid-cols-2 gap-x-6 gap-y-4 rounded-xl p-6 ${dark ? 'bg-on-scene text-scene' : 'bg-paper-2'}`}>
              <div className="col-span-2 flex items-baseline justify-between border-b border-current/20 pb-3">
                <dt className="sr-only">Batch</dt>
                <dd className="text-3xl font-extrabold tabular-nums">Batch {shown.padStart(3, '0')}</dd>
                <dd className="text-sm font-medium text-gold-text">Sample passport</dd>
              </div>
              {[
                ['Sealed', batch.sealed],
                ['Curd', batch.curd],
                ['On the flame', batch.flame],
                ['Jars filled', String(batch.jars)],
                ['Grain', batch.grain],
                ['Made in', 'Jodhpur'],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-sm opacity-60">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="mt-4 text-sm">We have no batch {shown || 'with that number'} on record. The number sits under the date on the label; try 045 to 047 in this preview.</p>
          ))}
      </div>
    </div>
  );
}
