import { gameQuestions } from '../data/questions';
import { prizes } from '../data/prizes';

export const QUESTION_TIME = 30;

export const initialGameState = {
  playerName: '',
  status: 'idle',
  currentQuestionIndex: 0,
  selectedAnswerId: null,
  confirmedAnswerId: null,
  score: 0,
  correctAnswers: 0,
  streak: 0,
  bestStreak: 0,
  time: QUESTION_TIME,
  hiddenAnswerIds: [],
  audienceVotes: null,
  aiSuggestion: null,
  usedQuestionIds: [],
  lifelines: {
    fiftyFifty: true,
    audience: true,
    skip: true,
    ai: true,
  },
};

function getCurrentQuestion(state) {
  return gameQuestions[state.currentQuestionIndex];
}

function getCorrectAnswerId(question) {
  return question.answers.find((answer) => answer.correct).id;
}

function clearQuestionUi(state) {
  return {
    ...state,
    selectedAnswerId: null,
    confirmedAnswerId: null,
    hiddenAnswerIds: [],
    audienceVotes: null,
    aiSuggestion: null,
    time: QUESTION_TIME,
  };
}

function createAudienceVotes(question) {
  const correctId = getCorrectAnswerId(question);
  const correctVote = 42 + Math.floor(Math.random() * 35);
  let remaining = 100 - correctVote;
  const votes = {};
  const wrongAnswers = question.answers.filter((answer) => answer.id !== correctId);

  wrongAnswers.forEach((answer, index) => {
    if (index === wrongAnswers.length - 1) {
      votes[answer.id] = remaining;
      return;
    }

    const vote = Math.floor(Math.random() * Math.max(8, remaining / 2));
    votes[answer.id] = vote;
    remaining -= vote;
  });

  votes[correctId] = correctVote;

  if (Math.random() < 0.18) {
    const strongestWrong = wrongAnswers[Math.floor(Math.random() * wrongAnswers.length)].id;
    const temp = votes[strongestWrong];
    votes[strongestWrong] = votes[correctId];
    votes[correctId] = temp;
  }

  return votes;
}

function createAiSuggestion(question) {
  const correctId = getCorrectAnswerId(question);
  const shouldMiss = Math.random() < 0.16;
  const answerId = shouldMiss
    ? question.answers.filter((answer) => answer.id !== correctId)[Math.floor(Math.random() * 3)].id
    : correctId;

  return {
    answerId,
    confidence: 58 + Math.floor(Math.random() * 35),
    reason: shouldMiss
      ? 'A IA leu rápido demais e confundiu o conceito com outro parecido.'
      : question.explanation,
  };
}

export function gameReducer(state, action) {
  switch (action.type) {
    case 'START_GAME':
      return {
        ...initialGameState,
        playerName: action.payload.playerName,
        status: 'playing',
        usedQuestionIds: [gameQuestions[0].id],
      };

    case 'SELECT_ANSWER':
      if (state.status !== 'playing' && state.status !== 'answering') return state;
      if (state.hiddenAnswerIds.includes(action.payload.answerId)) return state;
      return {
        ...state,
        status: 'answering',
        selectedAnswerId: action.payload.answerId,
      };

    case 'CONFIRM_ANSWER': {
      if (!state.selectedAnswerId || state.status !== 'answering') return state;
      const question = getCurrentQuestion(state);
      const isCorrect = getCorrectAnswerId(question) === state.selectedAnswerId;
      const nextStreak = isCorrect ? state.streak + 1 : 0;
      const prize = isCorrect ? prizes[state.currentQuestionIndex] : state.score;
      const isLastQuestion = state.currentQuestionIndex === gameQuestions.length - 1;

      return {
        ...state,
        status: isCorrect ? 'correct' : 'wrong',
        confirmedAnswerId: state.selectedAnswerId,
        score: prize,
        correctAnswers: isCorrect ? state.correctAnswers + 1 : state.correctAnswers,
        streak: nextStreak,
        bestStreak: Math.max(state.bestStreak, nextStreak),
        finishedByCorrectAnswer: isCorrect && isLastQuestion,
      };
    }

    case 'NEXT_QUESTION': {
      if (state.finishedByCorrectAnswer || state.currentQuestionIndex >= gameQuestions.length - 1) {
        return {
          ...state,
          status: 'finished',
        };
      }

      const nextIndex = state.currentQuestionIndex + 1;
      return clearQuestionUi({
        ...state,
        status: 'playing',
        currentQuestionIndex: nextIndex,
        usedQuestionIds: [...state.usedQuestionIds, gameQuestions[nextIndex].id],
        finishedByCorrectAnswer: false,
      });
    }

    case 'GAME_OVER':
      return {
        ...state,
        status: 'gameover',
        streak: 0,
      };

    case 'TIME_EXPIRED':
      if (state.status !== 'playing' && state.status !== 'answering') return state;
      return {
        ...state,
        status: 'wrong',
        selectedAnswerId: null,
        confirmedAnswerId: null,
        streak: 0,
      };

    case 'TICK':
      if (state.status !== 'playing' && state.status !== 'answering') return state;
      return {
        ...state,
        time: Math.max(0, state.time - 1),
      };

    case 'USE_LIFELINE': {
      const lifeline = action.payload.lifeline;
      if (!state.lifelines[lifeline]) return state;

      const question = getCurrentQuestion(state);

      if (lifeline === 'fiftyFifty') {
        const wrongIds = question.answers
          .filter((answer) => !answer.correct)
          .map((answer) => answer.id)
          .sort(() => Math.random() - 0.5)
          .slice(0, 2);

        return {
          ...state,
          hiddenAnswerIds: wrongIds,
          lifelines: { ...state.lifelines, [lifeline]: false },
        };
      }

      if (lifeline === 'audience') {
        return {
          ...state,
          audienceVotes: createAudienceVotes(question),
          lifelines: { ...state.lifelines, [lifeline]: false },
        };
      }

      if (lifeline === 'ai') {
        return {
          ...state,
          aiSuggestion: createAiSuggestion(question),
          lifelines: { ...state.lifelines, [lifeline]: false },
        };
      }

      if (lifeline === 'skip') {
        const availableIndex = gameQuestions.findIndex(
          (candidate, index) => !state.usedQuestionIds.includes(candidate.id) && index !== state.currentQuestionIndex,
        );

        if (availableIndex === -1) return state;

        return clearQuestionUi({
          ...state,
          currentQuestionIndex: availableIndex,
          usedQuestionIds: [...state.usedQuestionIds, gameQuestions[availableIndex].id],
          status: 'playing',
          lifelines: { ...state.lifelines, [lifeline]: false },
        });
      }

      return state;
    }

    case 'FINISH_GAME':
      return {
        ...state,
        status: 'finished',
      };

    case 'RESTART_GAME':
      return {
        ...initialGameState,
        playerName: state.playerName,
      };

    default:
      return state;
  }
}
