import React from 'react';
import { RotateCcw, Trophy } from 'lucide-react';
import { gameQuestions } from '../data/questions';
import { formatMoney } from '../data/prizes';

function getMessage(correctAnswers) {
  if (correctAnswers === gameQuestions.length) {
    return 'SENIOR REACT DEVELOPER. Você ganhou R$ 1.000.000 em conhecimento.';
  }

  if (correctAnswers >= 9) return 'React Developer detected.';
  if (correctAnswers >= 5) return 'Você sobreviveu ao React.';
  return 'Você caiu no useEffect sem cleanup.';
}

export function Result({ game, onRestart, bestResult }) {
  return (
    <main className="screen-grid grid min-h-screen place-items-center p-6">
      <section className="w-full max-w-5xl rounded-lg border border-cyan-300/30 bg-black/45 p-8 shadow-glow">
        <div className="mb-8 flex items-center gap-4">
          <div className="grid h-16 w-16 place-items-center rounded-lg border border-amber-300/50 bg-amber-300/15 text-amber-100">
            <Trophy className="h-9 w-9" />
          </div>
          <div>
            <p className="text-lg font-black uppercase tracking-[0.18em] text-cyan-100">Resultado final</p>
            <h1 className="text-5xl font-black text-white">VOCÊ É UM REACT DEVELOPER?</h1>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <ResultStat label="Jogador" value={game.playerName} />
          <ResultStat label="Prêmio" value={formatMoney(game.score)} />
          <ResultStat label="Acertos" value={`${game.correctAnswers} / ${gameQuestions.length}`} />
          <ResultStat label="Maior sequência" value={`x${game.bestStreak}`} />
        </div>

        <p className="mt-8 rounded-lg border border-white/10 bg-white/[0.06] p-6 text-3xl font-black leading-tight text-white">
          {getMessage(game.correctAnswers)}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xl font-bold text-white/75">
            Recorde salvo: {formatMoney(bestResult.bestPrize)} • {bestResult.bestCorrect} acertos
          </p>
          <button type="button" onClick={onRestart} className="flex items-center gap-3 rounded-lg bg-amber-300 px-6 py-4 text-xl font-black text-slate-950 shadow-gold">
            <RotateCcw className="h-6 w-6" />
            Jogar novamente
          </button>
        </div>
      </section>
    </main>
  );
}

function ResultStat({ label, value }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.06] p-5">
      <p className="text-lg font-black uppercase tracking-[0.14em] text-cyan-100">{label}</p>
      <p className="mt-2 text-3xl font-black text-white">{value}</p>
    </div>
  );
}
