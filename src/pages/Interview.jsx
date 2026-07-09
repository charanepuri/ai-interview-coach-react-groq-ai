import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

import { useInterview } from "../context/InterviewContext";

import { evaluateAnswer } from "../services/groqApi";

function Interview() {
  const navigate = useNavigate();

  const {
    session,
    addAnswer,
    nextQuestion,
    finishInterview,
  } = useInterview();

  const [answer, setAnswer] = useState("");

  const [feedback, setFeedback] = useState(null);

  const [loading, setLoading] = useState(false);

  if (session.questions.length === 0) {
    return <Navigate to="/" replace />;
  }

  const currentQuestion =
    session.questions[session.currentQuestionIndex];

  const handleSubmit = async () => {
    if (!answer.trim()) {
      alert("Please enter your answer.");
      return;
    }

    try {
      setLoading(true);

      const result =
        await evaluateAnswer(
          currentQuestion.question,
          answer
        );

      addAnswer({
        question: currentQuestion.question,
        answer,
        evaluation: result,
      });

      setFeedback(result);
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    setAnswer("");

    setFeedback(null);

    if (
      session.currentQuestionIndex + 1 >=
      session.questions.length
    ) {
      finishInterview();

      navigate("/results");

      return;
    }

    nextQuestion();
  };

  return (
    <div className="container">

      <h2>
        Question {session.currentQuestionIndex + 1} of{" "}
        {session.questions.length}
      </h2>

      <br />

      <h3>{currentQuestion.question}</h3>

      <br />

      <textarea
        rows="8"
        cols="80"
        value={answer}
        onChange={(e) =>
          setAnswer(e.target.value)
        }
      />

      <br />
      <br />

      {!feedback ? (
        <button
          className="btn btn-primary"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading
            ? "Evaluating..."
            : "Submit Answer"}
        </button>
      ) : (
        <>
          <hr />

          <h3>
            Score : {feedback.score}/10
          </h3>

          <h4>Strengths</h4>

          <ul>
            {feedback.strengths.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <h4>Weaknesses</h4>

          <ul>
            {feedback.weaknesses.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <h4>Suggestions</h4>

          <ul>
            {feedback.suggestions.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <h4>Ideal Answer</h4>

          <p>{feedback.idealAnswer}</p>

          <button
            className="btn btn-primary"
            onClick={handleNext}
          >
            {session.currentQuestionIndex + 1 ===
            session.questions.length
              ? "Finish Interview"
              : "Next Question"}
          </button>
        </>
      )}
    </div>
  );
}

export default Interview;