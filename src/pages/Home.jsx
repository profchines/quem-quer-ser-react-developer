import React from 'react';
import { Play, Trophy } from 'lucide-react';
import { formatMoney } from '../data/prizes';

export function Home({ playerName, setPlayerName, bestResult, onStart }) {
  function handleSubmit(event) {
    event.preventDefault();
    onStart(playerName.trim() || 'React Developer');
  }

  return (
    <main className="screen-grid grid min-h-screen place-items-center p-6">
      <section className="w-full max-w-5xl text-center">
        <div className="mb-8 inline-flex rounded-lg border border-cyan-300/40 bg-cyan-300/10 px-5 py-2 text-lg font-black text-cyan-100 shadow-glow">
          Workshop React • UI = f(state)
        </div>
        <h1 className="mx-auto max-w-4xl text-6xl font-black leading-none text-white xl:text-8xl">
          Quem Quer Ser um React Developer?
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-3xl font-bold leading-tight text-cyan-50/85">
          Teste seus conhecimentos. Sobreviva aos hooks. Chegue ao milhão.
        </p>

        <form onSubmit={handleSubmit} className="mx-auto mt-10 grid max-w-2xl gap-4 sm:grid-cols-[1fr_auto]">
          <label className="sr-only" htmlFor="player-name">Seu nome</label>
          <input
            id="player-name"
            value={playerName}
            onChange={(event) => setPlayerName(event.target.value)}
            placeholder="Seu nome"
            className="h-16 rounded-lg border border-white/15 bg-black/40 px-5 text-2xl font-bold text-white outline-none ring-cyan-300/40 transition placeholder:text-white/45 focus:border-cyan-300 focus:ring-4"
          />
          <button type="submit" className="flex h-16 items-center justify-center gap-3 rounded-lg bg-amber-300 px-7 text-xl font-black text-slate-950 shadow-gold transition hover:bg-amber-200">
            <Play className="h-6 w-6" />
            COMEÇAR O JOGO
          </button>
        </form>

        {bestResult.bestPrize > 0 && (
          <div className="mx-auto mt-8 flex max-w-2xl items-center justify-center gap-3 rounded-lg border border-amber-300/40 bg-amber-300/10 px-5 py-4 text-2xl font-black text-amber-100">
            <Trophy className="h-7 w-7" />
            Melhor resultado: {formatMoney(bestResult.bestPrize)} • {bestResult.bestCorrect} acertos
          </div>
        )}
      </section>
    </main>
  );
}
