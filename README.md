# Quem Quer Ser um React Developer?

Projeto utilizado em workshop interativo de React.

Uma aplicação em formato de game show para discutir componentização, props, event handlers, `useState`, estado derivado, renderização condicional, `useEffect`, cleanup, custom hooks e `useReducer`.

## Instalação

```bash
npm install
npm run dev
```

## Stack

- React
- Vite
- JavaScript
- Tailwind CSS
- Lucide React
- localStorage

## Workshop

### Missão 01 — State

Faça o jogo funcionar usando `useState`, props, event handlers e renderização condicional.

Pontos para explorar:

- selecionar alternativa;
- confirmar resposta;
- verificar alternativa correta;
- avançar pergunta;
- atualizar prêmio;
- finalizar partida.

### Missão 02 — Bug Hunt

Descubra por que o timer está quebrado.

Arquivo de apoio: `src/workshop/GameStarter.example.jsx`.

Procure por:

```js
// BUG WORKSHOP
```

Conceitos esperados:

- dependency array;
- functional update;
- cleanup.

### Missão 03 — Ajudas

Implemente uma das ajudas:

- 50 / 50;
- Universitários;
- Pular;
- Perguntar para IA.

Procure por:

```js
// TODO WORKSHOP
```

### Refatoração — useReducer

Transforme alterações isoladas de estado em eventos do jogo.

Antes:

```jsx
setScore(...);
setCurrentQuestion(...);
setSelectedAnswer(null);
setTime(30);
setStatus('playing');
```

Depois:

```jsx
dispatch({ type: 'ANSWER_CORRECT' });
```

O ponto pedagógico não é trocar todo `useState` por `useReducer`. É mostrar quando eventos do domínio deixam o código mais expressivo.

### Boss Final

Escolha uma mecânica para os participantes criarem:

- Streak;
- Vidas;
- Time Attack;
- Random Mode;
- Ajuda IA melhorada.

## Checkpoints sugeridos

Não é necessário criar branches automaticamente, mas estes nomes ajudam a organizar commits ou branches durante a aula:

```text
01-starter
02-state-complete
03-effect-complete
04-lifelines-complete
05-reducer-complete
06-final
```

## Estrutura

```text
src/
├── components/
├── data/
├── hooks/
├── pages/
├── reducers/
├── workshop/
├── App.jsx
├── main.jsx
└── index.css
```

## Ideia central

```text
UI = f(state)
```

A interface deve ser consequência do estado atual do jogo. Essa frase é o fio condutor da aula.
