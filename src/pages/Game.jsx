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

export function Game({ playerName, onFinish }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswerId, setSelectedAnswerId] = useState(null);
  const [confirmedAnswerId, setConfirmedAnswerId] = useState(null);
  const [status, setStatus] = useState('playing');
  const [score, setScore] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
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
  const hiddenAnswerIds = [];

  // BUG WORKSHOP
  // Missão 02: quantos problemas existem nesta implementação?
  useEffect(() => {
    setInterval(() => {
      setTime(time - 1);
    }, 1000);
  });

  useEffect(() => {
    if (time === 0 && (status === 'playing' || status === 'answering')) {
      // TODO WORKSHOP
      // Missão 01: tratar tempo esgotado como resposta errada.
      console.log('Tempo esgotado');
    }
  }, [time, status]);

  function clearQuestionUi() {
    // TODO WORKSHOP
    // Missão 01: limpar alternativa selecionada, feedback visual e resetar o timer.
    setSelectedAnswerId(null);
    setConfirmedAnswerId(null);
    setTime(QUESTION_TIME);
  }

  function handleModalNext() {
    // TODO WORKSHOP
    // Missão 01: avançar pergunta, finalizar partida ou reiniciar status.
    console.log('Próxima pergunta');
  }

  function handleSelectAnswer(answerId) {
    // TODO WORKSHOP
    // Missão 01: guardar a alternativa selecionada e mudar o status para answering.
    console.log(`Alternativa selecionada: ${answerId}`);
  }

  function handleConfirmAnswer() {
    // TODO WORKSHOP
    // Missão 01: verificar a resposta correta, atualizar prêmio, acertos e status.
    console.log('Confirmar resposta');
  }

  function handleUseLifeline(lifeline) {
    if (!lifelines[lifeline]) return;

    // TODO WORKSHOP
    // Missão 03: implementar a lógica real de cada ajuda.
    console.log(`Ajuda selecionada: ${lifeline}`);
  }

  function finishGame() {
    // TODO WORKSHOP
    // Missão 01: enviar o resultado final para a tela de resultado.
    console.log({ playerName, score, correctAnswers, bestStreak, status: 'finished' });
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
            hiddenAnswerIds={hiddenAnswerIds}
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
