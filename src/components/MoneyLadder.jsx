import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { checkpoints, formatMoney } from '../data/prizes';

export function MoneyLadder({ prizes, currentIndex }) {
  return (
    <aside className="w-full rounded-lg border border-white/10 bg-black/35 p-4 xl:w-80">
      <h2 className="mb-3 text-xl font-black text-white">Escada de premiação</h2>
      <div className="space-y-2">
        {[...prizes].reverse().map((prize, reversedIndex) => {
          const index = prizes.length - 1 - reversedIndex;
          const current = index === currentIndex;
          const checkpoint = checkpoints.includes(prize);

          return (
            <div
              key={prize}
              className={`flex items-center justify-between rounded-lg border px-3 py-2 text-lg font-black ${
                current
                  ? 'border-amber-300 bg-amber-300/20 text-amber-50 shadow-gold'
                  : checkpoint
                    ? 'border-emerald-300/35 bg-emerald-300/10 text-emerald-100'
                    : 'border-white/10 bg-white/[0.04] text-white/75'
              }`}
            >
              <span>{formatMoney(prize)}</span>
              {checkpoint && <ShieldCheck className="h-5 w-5" />}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
