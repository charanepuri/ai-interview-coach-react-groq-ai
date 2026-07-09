import "./HowItWorks.css";

import {
  FaCog,
  FaRobot,
  FaKeyboard,
  FaChartBar,
} from "react-icons/fa";

const steps = [
  {
    icon: <FaCog />,
    title: "Configure",
    description:
      "Choose language, interview type, role, difficulty, and the number of questions.",
  },
  {
    icon: <FaRobot />,
    title: "AI Questions",
    description:
      "Groq AI generates interview questions tailored to your selections.",
  },
  {
    icon: <FaKeyboard />,
    title: "Answer",
    description:
      "Type your responses and submit each answer for evaluation.",
  },
  {
    icon: <FaChartBar />,
    title: "Results",
    description:
      "Receive scores, detailed feedback, strengths, and improvement tips.",
  },
];

function HowItWorks() {
  return (
    <section id="how-it-works">

      <div className="container">

        <h2 className="section-title text-center">
          How It Works
        </h2>

        <p className="section-subtitle text-center">
          Practice interviews in four simple steps.
        </p>

        <div className="workflow">

          {steps.map((step, index) => (
            <div className="workflow-card" key={index}>

              <div className="step-number">
                {index + 1}
              </div>

              <div className="workflow-icon">
                {step.icon}
              </div>

              <h3>{step.title}</h3>

              <p>{step.description}</p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default HowItWorks;