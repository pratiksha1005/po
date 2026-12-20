# BrainBolt Quiz

A timed multiple-choice quiz built with **React** and **Vite**. Pick a topic (Web basics, Python, DevOps basics or a Mixed challenge), answer each question against a 20-second countdown, get instant feedback with a short explanation, then review the questions you missed. Your best score for each topic is saved in the browser.

## Features

- Four topics with shuffled questions and shuffled answer order
- 20-second countdown ring that turns red in the last 5 seconds
- Instant right or wrong feedback with an explanation
- Keyboard shortcuts: press 1 to 4 to choose an answer
- Score ring, a message based on your result, and a list of missed questions
- Best score per topic saved in `localStorage`
- Responsive layout with light and dark themes

## Run it locally

```bash
npm install
npm run dev
```

Open the address that Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build     # creates the dist/ folder
npm run preview   # serves dist/ locally to check it
```

## Project structure

```
src/
  main.jsx               app entry point
  App.jsx                switches between start, quiz and result screens
  styles.css             all styles and theme colours
  utils.js               shuffle() and best-score helpers
  data/questions.js      topics and questions
  components/
    StartScreen.jsx      topic picker
    Quiz.jsx             question flow, answers and feedback
    Timer.jsx            countdown ring
    Result.jsx           score and review
```

## Add your own questions

Open `src/data/questions.js` and add an object to a topic:

```js
{ q: 'Your question?', o: ['Right answer', 'Wrong 1', 'Wrong 2', 'Wrong 3'], e: 'Why the first answer is right.' }
```

The **first** option is always the correct one. The app shuffles the order when it shows the question.

## Tech

React 18, Vite 5, plain CSS.
