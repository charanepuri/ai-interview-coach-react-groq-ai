import "./InterviewSetup.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  LANGUAGES,
  INTERVIEW_TYPES,
  JOB_ROLES,
  EXPERIENCE_LEVELS,
  DIFFICULTY_LEVELS,
  QUESTION_COUNTS,
} from "../../utils/constants";

import { generateQuestions } from "../../services/groqApi";
import { useInterview } from "../../context/InterviewContext";

function InterviewSetup() {
  const navigate = useNavigate();

  const { startInterview } = useInterview();

  const [language, setLanguage] = useState(LANGUAGES[0]);
  const [interviewType, setInterviewType] = useState(INTERVIEW_TYPES[0]);
  const [jobRole, setJobRole] = useState(JOB_ROLES[0]);
  const [experience, setExperience] = useState(EXPERIENCE_LEVELS[0]);
  const [difficulty, setDifficulty] = useState(DIFFICULTY_LEVELS[0]);
  const [questions, setQuestions] = useState(QUESTION_COUNTS[0]);

  const [loading, setLoading] = useState(false);

  const handleStart = async () => {
    try {
      setLoading(true);

      const config = {
        language,
        interviewType,
        jobRole,
        experience,
        difficulty,
        totalQuestions: questions,
      };

      const response = await generateQuestions(config);

      startInterview(config, response.questions);

      navigate("/interview");
    } catch (error) {
      console.error(error);
      alert("Failed to generate interview questions. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="interview-setup">
      <div className="container">
        <div className="setup-card">
          <h2 className="section-title text-center">
            Interview Setup
          </h2>

          <div className="setup-grid">

            <div className="form-group">
              <label>Language</label>

              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                {LANGUAGES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Interview Type</label>

              <select
                value={interviewType}
                onChange={(e) => setInterviewType(e.target.value)}
              >
                {INTERVIEW_TYPES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Job Role</label>

              <select
                value={jobRole}
                onChange={(e) => setJobRole(e.target.value)}
              >
                {JOB_ROLES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Experience</label>

              <select
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
              >
                {EXPERIENCE_LEVELS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Difficulty</label>

              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
              >
                {DIFFICULTY_LEVELS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Number of Questions</label>

              <select
                value={questions}
                onChange={(e) => setQuestions(Number(e.target.value))}
              >
                {QUESTION_COUNTS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

          </div>

          <div className="setup-button">
            <button
              className="btn btn-primary"
              onClick={handleStart}
              disabled={loading}
            >
              {loading
                ? "Generating Questions..."
                : "Start Interview"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default InterviewSetup;