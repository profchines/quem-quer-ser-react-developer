import React from 'react';
import { Code2, Trophy } from 'lucide-react';
import { Timer } from './Timer';
import { formatMoney } from '../data/prizes';

export function GameHeader({ current, total, time, score }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-black/20 px-6 py-4 backdrop-blur">
      <div className="flex items-center gap-3">
        <div className="grid h-12 w-12 place-items-center rounded-lg border border-cyan-300/50 bg-cyan-300/10 text-cyan-200 shadow-glow">
          <Code2 className="h-7 w-7" />
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-200">Game Workshop</p>
          <h1 className="text-2xl font-black text-white">Quem Quer Ser um React Developer?</h1>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="rounded-lg border border-white/15 bg-white/10 px-4 py-2 text-xl font-black text-white">
          Pergunta {current} / {total}
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-amber-300/40 bg-amber-300/10 px-4 py-2 text-xl font-black text-amber-100">
          <Trophy className="h-5 w-5" />
          {formatMoney(score)}
        </div>
        <Timer time={time} />
      </div>
    </header>
  );
}
