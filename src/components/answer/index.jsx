import { useState } from "react";
import styles from "./styles.module.css";

function Answer({ correctAnswer, updatePoints }) {
  const [value, setValue] = useState("");
  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    setValue(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmed = value.trim();
    if (trimmed === "") return;

    const userAnswer = Number(trimmed);
    const isCorrect = userAnswer === correctAnswer;

    setMessage(
      isCorrect ? (
        "✅ Right!"
      ) : (
        <>
          ❌ Incorrect. The correct answer is:{" "}
          <span className={styles.correctAnswer}>{correctAnswer}</span>
        </>
      ),
    );

    setTimeout(() => {
      updatePoints(isCorrect);
      setMessage("");
    }, 1200);

    setValue("");
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        className={styles.input}
        type="number"
        value={value}
        onChange={handleChange}
        placeholder="Answer"
      />
      <button className={styles.button} type="submit">
        Check
      </button>

      {message && <p>{message}</p>}
    </form>
  );
}

export default Answer;
