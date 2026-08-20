import React from 'react';
import { Clock } from 'lucide-react';

export function Timer({ time }) {
  const danger = time <= 10;

  return (
    <div className={`flex items-center gap-2 rounded-lg border px-4 py-2 text-2xl font-black ${danger ? 'border-rose-400 bg-rose-500/15 text-rose-100' : 'border-cyan-300/40 bg-cyan-300/10 text-cyan-100'}`}>
      <Clock className="h-6 w-6" />
      <span>{time}s</span>
    </div>
  );
}
