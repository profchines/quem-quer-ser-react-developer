import React from 'react';
export function AudienceChart({ votes }) {
  if (!votes) return null;

  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.06] p-4">
      <h3 className="mb-3 text-lg font-black text-white">Universitários</h3>
      <div className="space-y-3">
        {Object.entries(votes).map(([answerId, percent]) => (
          <div key={answerId} className="grid grid-cols-[2rem_1fr_3rem] items-center gap-3">
            <span className="text-lg font-black uppercase text-cyan-100">{answerId}</span>
            <div className="h-4 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-amber-300" style={{ width: `${percent}%` }} />
            </div>
            <span className="text-right text-lg font-black text-white">{percent}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
