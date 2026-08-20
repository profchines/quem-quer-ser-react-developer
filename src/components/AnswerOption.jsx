import React from 'react';
import { CheckCircle2, Circle, XCircle } from 'lucide-react';

const letters = {
  a: 'A',
  b: 'B',
  c: 'C',
  d: 'D',
};

export function AnswerOption({ answer, selected, revealed, correct, wrong, hidden, onSelect }) {
  if (hidden) {
    return (
      <div className="min-h-24 rounded-lg border border-white/10 bg-white/[0.03] p-4 opacity-35">
        <span className="text-lg font-black text-white/40">{letters[answer.id]}</span>
      </div>
    );
  }

  const stateClass = correct
    ? 'border-emerald-300 bg-emerald-400/15 text-emerald-50 shadow-glow'
    : wrong
      ? 'border-rose-300 bg-rose-400/15 text-rose-50'
      : selected
        ? 'border-amber-300 bg-amber-300/15 text-amber-50 shadow-gold'
        : 'border-white/15 bg-white/8 text-white hover:border-cyan-300/60 hover:bg-cyan-300/10';

  return (
    <button
      type="button"
      onClick={() => onSelect(answer.id)}
      disabled={revealed}
      className={`flex min-h-24 w-full items-start gap-4 rounded-lg border p-4 text-left transition ${stateClass}`}
    >
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-current/40 text-2xl font-black">
        {letters[answer.id]}
      </span>
      <span className="answer-code flex-1 text-xl font-bold leading-snug">{answer.label}</span>
      {correct && <CheckCircle2 className="h-7 w-7 shrink-0" />}
      {wrong && <XCircle className="h-7 w-7 shrink-0" />}
      {!correct && !wrong && <Circle className="h-7 w-7 shrink-0 opacity-45" />}
    </button>
  );
}
