import { createContext, useContext, useState } from "react";

const InterviewContext = createContext();

const initialSession = {
  config: {},

  questions: [],

  currentQuestionIndex: 0,

  answers: [],

  interviewCompleted: false,

  overallScore: 0,
};

export function InterviewProvider({ children }) {
  const [session, setSession] = useState(initialSession);

  const startInterview = (config, questions) => {
    setSession({
      config,
      questions,
      currentQuestionIndex: 0,
      answers: [],
      interviewCompleted: false,
      overallScore: 0,
    });
  };

  const addAnswer = (answerData) => {
    setSession((prev) => ({
      ...prev,
      answers: [...prev.answers, answerData],
    }));
  };

  const nextQuestion = () => {
    setSession((prev) => ({
      ...prev,
      currentQuestionIndex:
        prev.currentQuestionIndex + 1,
    }));
  };

  const finishInterview = () => {
    setSession((prev) => ({
      ...prev,
      interviewCompleted: true,
    }));
  };

  const resetInterview = () => {
    setSession(initialSession);
  };

  return (
    <InterviewContext.Provider
      value={{
        session,
        setSession,
        startInterview,
        addAnswer,
        nextQuestion,
        finishInterview,
        resetInterview,
      }}
    >
      {children}
    </InterviewContext.Provider>
  );
}

export const useInterview = () =>
  useContext(InterviewContext);