function QuestionCard({

  question,

  currentIndex,

  total,

  handleAnswer,

  selected

}) {

  return (

    <div className="card">

      <p>
        Question {currentIndex + 1} of {total}
      </p>

      <h2>{question.question}</h2>

      {question.options.map((option, index) => (

        <button

          key={index}

          onClick={() => handleAnswer(index)}

          disabled={selected !== null}

          className={
            selected === null
            ? ""
            : index === question.correct
            ? "correct"
            : selected === index
            ? "wrong"
            : ""
          }
        >

          {option}

        </button>

      ))}

      {selected !== null && (

        <p>{question.explanation}</p>

      )}

    </div>
  );
}

export default QuestionCard;