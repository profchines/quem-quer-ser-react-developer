import React from 'react';
export function GameOverModal({ onRestart }) {
  return (
    <div className="fixed inset-0 z-20 grid place-items-center bg-black/75 p-6 backdrop-blur-sm">
      <section className="w-full max-w-xl rounded-lg border border-rose-300 bg-rose-950/90 p-6 text-center">
        <h2 className="mb-3 text-4xl font-black text-white">Tempo esgotado</h2>
        <p className="mb-6 text-xl font-bold text-white/80">Você caiu no timer. Ótimo momento para falar de cleanup.</p>
        <button type="button" onClick={onRestart} className="rounded-lg bg-white px-6 py-3 text-lg font-black text-slate-950">
          Jogar novamente
        </button>
      </section>
    </div>
  );
}
