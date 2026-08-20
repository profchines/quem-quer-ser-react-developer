import React from 'react';
import { Sparkles } from 'lucide-react';
import { AnswerOption } from './AnswerOption';

export function QuestionCard({ question, selectedAnswerId, confirmedAnswerId, hiddenAnswerIds, status, onSelect }) {
  const correctAnswerId = question.answers.find((answer) => answer.correct).id;
  const revealed = status === 'correct' || status === 'wrong' || status === 'finished' || status === 'gameover';

  return (
    <main className="flex min-h-0 flex-1 flex-col gap-5">
      <div className="rounded-lg border border-cyan-300/30 bg-black/30 p-6 shadow-glow">
        <div className="mb-4 flex items-center justify-between gap-4">
          <span className="rounded-lg bg-cyan-300/15 px-4 py-2 text-lg font-black text-cyan-100">
            {question.category} • {question.difficulty}
          </span>
          <Sparkles className="h-7 w-7 text-amber-200" />
        </div>
        <h2 className="answer-code text-3xl font-black leading-tight text-white xl:text-4xl">{question.question}</h2>
      </div>

      <div className="grid flex-1 grid-cols-1 gap-4 xl:grid-cols-2">
        {question.answers.map((answer) => (
          <AnswerOption
            key={answer.id}
            answer={answer}
            selected={selectedAnswerId === answer.id}
            revealed={revealed}
            correct={revealed && answer.id === correctAnswerId}
            wrong={revealed && confirmedAnswerId === answer.id && answer.id !== correctAnswerId}
            hidden={hiddenAnswerIds.includes(answer.id)}
            onSelect={onSelect}
          />
        ))}
      </div>
    </main>
  );
}
