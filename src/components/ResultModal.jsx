import React from 'react';
import { Bot, BrainCircuit } from 'lucide-react';

export function ResultModal({ status, question, aiSuggestion, onNext, onFinish }) {
  const visible = status === 'correct' || status === 'wrong';
  if (!visible) return null;

  const correct = status === 'correct';

  return (
    <div className="fixed inset-0 z-20 grid place-items-center bg-black/70 p-6 backdrop-blur-sm">
      <section className={`w-full max-w-3xl rounded-lg border p-6 shadow-glow ${correct ? 'border-emerald-300 bg-emerald-950/90' : 'border-rose-300 bg-rose-950/90'}`}>
        <div className="mb-4 flex items-center gap-3">
          <BrainCircuit className="h-8 w-8" />
          <h2 className="text-3xl font-black text-white">{correct ? 'Resposta correta!' : 'Resposta errada!'}</h2>
        </div>
        <p className="mb-6 text-2xl font-bold leading-relaxed text-white/90">{question.explanation}</p>
        {aiSuggestion && (
          <div className="mb-6 rounded-lg border border-cyan-300/30 bg-cyan-300/10 p-4 text-cyan-50">
            <div className="mb-2 flex items-center gap-2 text-xl font-black">
              <Bot className="h-6 w-6" />
              IA fictícia
            </div>
            <p className="text-lg">A IA apostou na alternativa {aiSuggestion.answerId.toUpperCase()} com {aiSuggestion.confidence}% de confiança.</p>
          </div>
        )}
        <div className="flex justify-end gap-3">
          {!correct && (
            <button type="button" onClick={onFinish} className="rounded-lg border border-white/20 px-5 py-3 text-lg font-black text-white">
              Encerrar
            </button>
          )}
          <button type="button" onClick={onNext} className="rounded-lg bg-amber-300 px-6 py-3 text-lg font-black text-slate-950">
            {correct ? 'Próxima pergunta' : 'Ver resultado'}
          </button>
        </div>
      </section>
    </div>
  );
}
