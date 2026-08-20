import { Bot, GraduationCap, PanelLeftClose, SkipForward } from 'lucide-react';
import React, { useEffect } from 'react';
import { AudienceChart } from '../components/AudienceChart';
import { GameHeader } from '../components/GameHeader';
import { LifelineButton } from '../components/LifelineButton';
import { MoneyLadder } from '../components/MoneyLadder';
import { QuestionCard } from '../components/QuestionCard';
import { ResultModal } from '../components/ResultModal';
import { gameQuestions } from '../data/questions';
import { prizes } from '../data/prizes';

export function Game({ game, dispatch }) {
  const question = gameQuestions[game.currentQuestionIndex];
  const canConfirm = game.status === 'answering' && game.selectedAnswerId;

  useEffect(() => {
    if (game.status !== 'playing' && game.status !== 'answering') return undefined;

    const timer = setInterval(() => {
      dispatch({ type: 'TICK' });
    }, 1000);

    return () => clearInterval(timer);
  }, [dispatch, game.status, game.currentQuestionIndex]);

  useEffect(() => {
    if (game.time === 0 && (game.status === 'playing' || game.status === 'answering')) {
      dispatch({ type: 'TIME_EXPIRED' });
    }
  }, [dispatch, game.time, game.status]);

  function handleModalNext() {
    if (game.status === 'wrong') {
      dispatch({ type: 'FINISH_GAME' });
      return;
    }

    dispatch({ type: 'NEXT_QUESTION' });
  }

  return (
    <div className="screen-grid flex min-h-screen flex-col">
      <GameHeader current={game.currentQuestionIndex + 1} total={gameQuestions.length} time={game.time} score={game.score} />

      <div className="grid flex-1 gap-5 p-5 xl:grid-cols-[1fr_20rem]">
        <section className="flex min-w-0 flex-col gap-5">
          <QuestionCard
            question={question}
            selectedAnswerId={game.selectedAnswerId}
            confirmedAnswerId={game.confirmedAnswerId}
            hiddenAnswerIds={game.hiddenAnswerIds}
            status={game.status}
            onSelect={(answerId) => dispatch({ type: 'SELECT_ANSWER', payload: { answerId } })}
          />

          <div className="grid gap-4 rounded-lg border border-white/10 bg-black/30 p-4 xl:grid-cols-[1fr_auto]">
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              <LifelineButton icon={PanelLeftClose} label="50 / 50" available={game.lifelines.fiftyFifty} onClick={() => dispatch({ type: 'USE_LIFELINE', payload: { lifeline: 'fiftyFifty' } })} />
              <LifelineButton icon={GraduationCap} label="Universitários" available={game.lifelines.audience} onClick={() => dispatch({ type: 'USE_LIFELINE', payload: { lifeline: 'audience' } })} />
              <LifelineButton icon={SkipForward} label="Pular" available={game.lifelines.skip} onClick={() => dispatch({ type: 'USE_LIFELINE', payload: { lifeline: 'skip' } })} />
              <LifelineButton icon={Bot} label="IA" available={game.lifelines.ai} onClick={() => dispatch({ type: 'USE_LIFELINE', payload: { lifeline: 'ai' } })} />
            </div>
            <button
              type="button"
              disabled={!canConfirm}
              onClick={() => dispatch({ type: 'CONFIRM_ANSWER' })}
              className={`min-h-16 rounded-lg px-8 text-xl font-black transition ${
                canConfirm ? 'bg-amber-300 text-slate-950 shadow-gold hover:bg-amber-200' : 'bg-white/10 text-white/35'
              }`}
            >
              CONFIRMAR
            </button>
          </div>

          <div className="grid gap-4 xl:grid-cols-2">
            <AudienceChart votes={game.audienceVotes} />
            {game.aiSuggestion && (
              <div className="rounded-lg border border-cyan-300/30 bg-cyan-300/10 p-4 text-cyan-50">
                <h3 className="mb-2 flex items-center gap-2 text-lg font-black">
                  <Bot className="h-6 w-6" />
                  Perguntar para IA
                </h3>
                <p className="text-xl font-bold">A IA acredita que seja {game.aiSuggestion.answerId.toUpperCase()}.</p>
                <p className="mt-1 text-lg">Confiança: {game.aiSuggestion.confidence}%</p>
              </div>
            )}
          </div>
        </section>

        <MoneyLadder prizes={prizes} currentIndex={game.currentQuestionIndex} />
      </div>

      <ResultModal status={game.status} question={question} aiSuggestion={game.aiSuggestion} onNext={handleModalNext} onFinish={() => dispatch({ type: 'FINISH_GAME' })} />
    </div>
  );
}
