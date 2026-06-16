function Result({

  score,

  total,

  restartQuiz

}) {

  const percentage =
  Math.round((score / total) * 100);

  return (

    <div className="card">

      <h2>Quiz Complete</h2>

      <p>
        Score : {score}/{total}
      </p>

      <p>
        Percentage : {percentage}%
      </p>

      <button onClick={restartQuiz}>
        Play Again
      </button>

    </div>
  );
}

export default Result;