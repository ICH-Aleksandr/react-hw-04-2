import { useState } from "react";
import Answer from "../answer";
import styles from "./styles.module.css";

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function MathQuiz() {
  const [points, setPoints] = useState(0);

  const [a, setA] = useState(() => getRandomInt(1, 20));
  const [b, setB] = useState(() => getRandomInt(1, 20));

  const updatePoints = (isCorrect) => {
    setPoints((prev) => prev + (isCorrect ? 1 : -1));

    setA(getRandomInt(1, 20));
    setB(getRandomInt(1, 20));
  };

  const correctAnswer = a + b;

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Math Quiz</h1>

        <div className={styles.score}>
          Score: &nbsp;&nbsp;<span className={styles.points}>{points}</span>
          <button className={styles.reset} onClick={() => setPoints(0)}>
            Reset
          </button>
        </div>

        <div className={styles.task}>
          Question: &nbsp;&nbsp; <b>{a}</b> + <b>{b}</b> = ?
        </div>

        <Answer correctAnswer={correctAnswer} updatePoints={updatePoints} />
      </div>
    </div>
  );
}

export default MathQuiz;
