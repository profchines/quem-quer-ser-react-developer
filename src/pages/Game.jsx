import { Bot, GraduationCap, PanelLeftClose, SkipForward } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { GameHeader } from '../components/GameHeader';
import { LifelineButton } from '../components/LifelineButton';
import { MoneyLadder } from '../components/MoneyLadder';
import { QuestionCard } from '../components/QuestionCard';
import { ResultModal } from '../components/ResultModal';
import { gameQuestions } from '../data/questions';
import { prizes } from '../data/prizes';

const QUESTION_TIME = 30;

function getCorrectAnswerId(question) {
  return question.answers.find((answer) => answer.correct).id;
}

export function Game({ playerName, onFinish }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswerId, setSelectedAnswerId] = useState(null);
  const [confirmedAnswerId, setConfirmedAnswerId] = useState(null);
  const [status, setStatus] = useState('playing');
  const [score, setScore] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [time, setTime] = useState(QUESTION_TIME);
  const [lifelines, setLifelines] = useState({
    fiftyFifty: true,
    audience: true,
    skip: true,
    ai: true,
  });

  const question = gameQuestions[currentQuestionIndex];
  const canConfirm = status === 'answering' && selectedAnswerId;

  useEffect(() => {
    if (status !== 'playing' && status !== 'answering') return undefined;

    const timer = setInterval(() => {
      setTime((current) => Math.max(0, current - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [status, currentQuestionIndex]);

  useEffect(() => {
    if (time === 0 && (status === 'playing' || status === 'answering')) {
      setStatus('wrong');
      setSelectedAnswerId(null);
      setConfirmedAnswerId(null);
      setStreak(0);
    }
  }, [time, status]);

  function clearQuestionUi() {
    setSelectedAnswerId(null);
    setConfirmedAnswerId(null);
    setTime(QUESTION_TIME);
  }

  function handleModalNext() {
    if (status === 'wrong') {
      finishGame();
      return;
    }

    if (currentQuestionIndex >= gameQuestions.length - 1) {
      finishGame();
      return;
    }

    const nextIndex = currentQuestionIndex + 1;
    setCurrentQuestionIndex(nextIndex);
    setStatus('playing');
    clearQuestionUi();
  }

  function handleSelectAnswer(answerId) {
    if (status !== 'playing' && status !== 'answering') return;
    setSelectedAnswerId(answerId);
    setStatus('answering');
  }

  function handleConfirmAnswer() {
    if (!selectedAnswerId || status !== 'answering') return;

    const isCorrect = getCorrectAnswerId(question) === selectedAnswerId;
    setConfirmedAnswerId(selectedAnswerId);

    if (isCorrect) {
      const nextStreak = streak + 1;
      setScore(prizes[currentQuestionIndex]);
      setCorrectAnswers((current) => current + 1);
      setStreak(nextStreak);
      setBestStreak((current) => Math.max(current, nextStreak));
      setStatus('correct');
      return;
    }

    setStreak(0);
    setStatus('wrong');
  }

  function handleUseLifeline(lifeline) {
    if (!lifelines[lifeline]) return;

    // TODO WORKSHOP
    // Missão 03: implementar a lógica real de cada ajuda.
    console.log(`Ajuda selecionada: ${lifeline}`);
    setLifelines((current) => ({ ...current, [lifeline]: false }));
  }

  function finishGame() {
    onFinish({
      playerName,
      score,
      correctAnswers,
      bestStreak,
      status: 'finished',
    });
  }

  return (
    <div className="screen-grid flex min-h-screen flex-col">
      <GameHeader current={currentQuestionIndex + 1} total={gameQuestions.length} time={time} score={score} />

      <div className="grid flex-1 gap-5 p-5 xl:grid-cols-[1fr_20rem]">
        <section className="flex min-w-0 flex-col gap-5">
          <QuestionCard
            question={question}
            selectedAnswerId={selectedAnswerId}
            confirmedAnswerId={confirmedAnswerId}
            hiddenAnswerIds={[]}
            status={status}
            onSelect={handleSelectAnswer}
          />

          <div className="grid gap-4 rounded-lg border border-white/10 bg-black/30 p-4 xl:grid-cols-[1fr_auto]">
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              <LifelineButton icon={PanelLeftClose} label="50 / 50" available={lifelines.fiftyFifty} onClick={() => handleUseLifeline('fiftyFifty')} />
              <LifelineButton icon={GraduationCap} label="Universitários" available={lifelines.audience} onClick={() => handleUseLifeline('audience')} />
              <LifelineButton icon={SkipForward} label="Pular" available={lifelines.skip} onClick={() => handleUseLifeline('skip')} />
              <LifelineButton icon={Bot} label="IA" available={lifelines.ai} onClick={() => handleUseLifeline('ai')} />
            </div>
            <button
              type="button"
              disabled={!canConfirm}
              onClick={handleConfirmAnswer}
              className={`min-h-16 rounded-lg px-8 text-xl font-black transition ${
                canConfirm ? 'bg-amber-300 text-slate-950 shadow-gold hover:bg-amber-200' : 'bg-white/10 text-white/35'
              }`}
            >
              CONFIRMAR
            </button>
          </div>

          <div className="rounded-lg border border-cyan-300/20 bg-cyan-300/10 p-4 text-lg font-bold text-cyan-50/80">
            Ajudas prontas visualmente. Na Missão 03, os participantes implementam 50 / 50, Universitários, Pular e IA.
          </div>
        </section>

        <MoneyLadder prizes={prizes} currentIndex={currentQuestionIndex} />
      </div>

      <ResultModal status={status} question={question} aiSuggestion={null} onNext={handleModalNext} onFinish={finishGame} />
    </div>
  );
}
