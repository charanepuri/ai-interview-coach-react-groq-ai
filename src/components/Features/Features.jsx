import "./Features.css";

import {
  FaRobot,
  FaStar,
  FaChartLine,
  FaLanguage,
  FaLayerGroup,
  FaRocket,
} from "react-icons/fa";

const features = [
  {
    icon: <FaRobot />,
    title: "AI Interview Questions",
    description:
      "Generate role-specific interview questions powered by Groq AI.",
  },
  {
    icon: <FaStar />,
    title: "Answer Evaluation",
    description:
      "Receive instant scores and detailed analysis for every answer.",
  },
  {
    icon: <FaChartLine />,
    title: "Improvement Tips",
    description:
      "Get personalized suggestions to improve your interview performance.",
  },
  {
    icon: <FaLanguage />,
    title: "Multiple Languages",
    description:
      "Practice interviews in your preferred language.",
  },
  {
    icon: <FaLayerGroup />,
    title: "Difficulty Levels",
    description:
      "Choose Easy, Medium, Hard, or Expert based on your preparation.",
  },
  {
    icon: <FaRocket />,
    title: "Practice Anytime",
    description:
      "Prepare for interviews anytime with unlimited AI-powered practice.",
  },
];

function Features() {
  return (
    <section id="features">

      <div className="container">

        <h2 className="section-title text-center">
          Powerful Features
        </h2>

        <p className="section-subtitle text-center">
          Everything you need to prepare confidently for your next interview.
        </p>

        <div className="features-grid">

          {features.map((feature, index) => (
            <div className="feature-card" key={index}>

              <div className="feature-icon">
                {feature.icon}
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Features;