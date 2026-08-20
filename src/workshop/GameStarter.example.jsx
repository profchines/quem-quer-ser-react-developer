import React, { useEffect, useState } from 'react';
import { gameQuestions } from '../data/questions';

export function GameStarterExample() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [status, setStatus] = useState('playing');
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [time, setTime] = useState(30);
  const [lifelines, setLifelines] = useState({
    fiftyFifty: true,
    audience: true,
    skip: true,
    ai: true,
  });

  const question = gameQuestions[currentQuestion];

  // BUG WORKSHOP
  // Quantos problemas existem nesta implementação?
  useEffect(() => {
    setInterval(() => {
      setTime(time - 1);
    }, 1000);
  });

  function handleSelectAnswer(answerId) {
    // TODO WORKSHOP
    // Missão 01: guardar a alternativa selecionada e mudar o status para answering.
    console.log(answerId);
  }

  function handleConfirmAnswer() {
    // TODO WORKSHOP
    // Missão 01: verificar se selectedAnswer é a alternativa correta.
    // Se acertar: atualizar prêmio, acertos e status.
    // Se errar: encerrar ou mostrar resultado.
  }

  function handleNextQuestion() {
    // TODO WORKSHOP
    // Missão 01: avançar a pergunta sem esquecer de limpar selectedAnswer e resetar time.
  }

  function handleFiftyFifty() {
    // TODO WORKSHOP
    // Missão 03: selecionar aleatoriamente duas alternativas incorretas e ocultá-las.
    // Não mutar o array original.
    setLifelines({ ...lifelines, fiftyFifty: false });
  }

  function handleAudience() {
    // TODO WORKSHOP
    // Missão 03: abrir modal com votação fictícia somando 100%.
    setLifelines({ ...lifelines, audience: false });
  }

  function handleSkip() {
    // TODO WORKSHOP
    // Missão 03: trocar por outra pergunta ainda não utilizada.
    setLifelines({ ...lifelines, skip: false });
  }

  function handleAiHelp() {
    // TODO WORKSHOP
    // Missão 03: gerar localmente { answerId: 'c', confidence: 78 }.
    // A IA pode errar de vez em quando.
    setLifelines({ ...lifelines, ai: false });
  }

  return (
    <div>
      <p>Starter visual: reaproveite os componentes da versão final para não gastar aula com CSS.</p>
      <p>Pergunta atual: {question.question}</p>
      <p>Status: {status}</p>
      <p>Score: {score}</p>
      <p>Tempo: {time}</p>
      <button type="button" onClick={() => handleSelectAnswer('a')}>Selecionar A</button>
      <button type="button" onClick={handleConfirmAnswer}>Confirmar</button>
      <button type="button" onClick={handleNextQuestion}>Próxima</button>
      <button type="button" onClick={handleFiftyFifty}>50 / 50</button>
      <button type="button" onClick={handleAudience}>Universitários</button>
      <button type="button" onClick={handleSkip}>Pular</button>
      <button type="button" onClick={handleAiHelp}>IA</button>
    </div>
  );
}
