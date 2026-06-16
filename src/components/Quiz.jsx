import { useEffect, useState } from "react";
import QuestionCard from "./QuestionCard";
import Result from "./Result";

function Quiz() {

  const [questions, setQuestions] = useState([]);

  const [currentIndex, setCurrentIndex] = useState(0);

  const [score, setScore] = useState(0);

  const [showResult, setShowResult] = useState(false);

  const [selected, setSelected] = useState(null);

  const [error, setError] = useState("");

  // Fisher Yates Shuffle
  function shuffle(array) {

    const arr = [...array];

    for (let i = arr.length - 1; i > 0; i--) {

      const j =
      Math.floor(Math.random() * (i + 1));

      [arr[i], arr[j]] =
      [arr[j], arr[i]];
    }

    return arr;
  }

  // Load JSON
  useEffect(() => {

    async function loadQuestions() {

      try {

        const res =
        await fetch("/src/data/questions.json");

        if (!res.ok) {
          throw new Error("Could not load JSON");
        }

        const data = await res.json();

        setQuestions(shuffle(data));

      } catch (err) {

        setError(err.message);
      }
    }

    loadQuestions();

  }, []);

  // Handle Answer
  function handleAnswer(index) {

    setSelected(index);

    const correctAnswer =
    questions[currentIndex].correct;

    if (index === correctAnswer) {

      setScore(score + 1);
    }

    setTimeout(() => {

      if (currentIndex + 1 < questions.length) {

        setCurrentIndex(currentIndex + 1);

        setSelected(null);

      } else {

        setShowResult(true);
      }

    }, 2000);
  }

  // Restart Quiz
  function restartQuiz() {

    setCurrentIndex(0);

    setScore(0);

    setShowResult(false);

    setSelected(null);

    setQuestions(shuffle(questions));
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (questions.length === 0) {
    return <p>Loading...</p>;
  }

  if (showResult) {
    return (
      <Result
        score={score}
        total={questions.length}
        restartQuiz={restartQuiz}
      />
    );
  }

  return (
    <QuestionCard
      question={questions[currentIndex]}
      currentIndex={currentIndex}
      total={questions.length}
      handleAnswer={handleAnswer}
      selected={selected}
    />
  );
}

export default Quiz;