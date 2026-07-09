import { useMemo } from "react";
import { useNavigate, Navigate } from "react-router-dom";

import { useInterview } from "../context/InterviewContext";

function Results() {
  const navigate = useNavigate();

  const { session, resetInterview } = useInterview();

  if (session.answers.length === 0) {
    return <Navigate to="/" replace />;
  }

  const result = useMemo(() => {
    const totalScore = session.answers.reduce(
      (sum, item) => sum + Number(item.evaluation.score || 0),
      0
    );

    const averageScore = (
      totalScore / session.answers.length
    ).toFixed(1);

    const strengths = [
      ...new Set(
        session.answers.flatMap(
          (item) => item.evaluation.strengths || []
        )
      ),
    ];

    const weaknesses = [
      ...new Set(
        session.answers.flatMap(
          (item) => item.evaluation.weaknesses || []
        )
      ),
    ];

    const suggestions = [
      ...new Set(
        session.answers.flatMap(
          (item) => item.evaluation.suggestions || []
        )
      ),
    ];

    return {
      averageScore,
      strengths,
      weaknesses,
      suggestions,
    };
  }, [session.answers]);

  const handlePracticeAgain = () => {
    resetInterview();
    navigate("/");
  };

  return (
    <section className="container" style={{ padding: "80px 20px" }}>

      <h1 className="section-title text-center">
        Interview Results
      </h1>

      <div
        style={{
          marginTop: "40px",
          padding: "30px",
          border: "1px solid #334155",
          borderRadius: "16px",
        }}
      >
        <h2>
          Overall Score : {result.averageScore} / 10
        </h2>

        <br />

        <h3>Question Wise Scores</h3>

        <ul>
          {session.answers.map((item, index) => (
            <li key={index}>
              Question {index + 1} : {item.evaluation.score}/10
            </li>
          ))}
        </ul>

        <br />

        <h3>Strengths</h3>

        <ul>
          {result.strengths.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

        <br />

        <h3>Weaknesses</h3>

        <ul>
          {result.weaknesses.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

        <br />

        <h3>Suggestions</h3>

        <ul>
          {result.suggestions.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

        <br />

        <button
          className="btn btn-primary"
          onClick={handlePracticeAgain}
        >
          Practice Again
        </button>

      </div>

    </section>
  );
}

export default Results;