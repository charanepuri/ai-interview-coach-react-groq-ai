import "./Hero.css";

function Hero() {
  const scrollToSetup = () => {
    const section = document.getElementById("interview-setup");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="hero" className="hero">

      <div className="container">

        <div className="hero-content fade-in">

          <span className="hero-badge">
            🤖 AI Powered Interview Practice
          </span>

          <h1>
            Welcome to
            <span> AI Interview Coach</span>
          </h1>

          <p>
            Practice smarter. Build confidence.
            Crack your next interview with AI-powered
            mock interviews, instant evaluation,
            and personalized feedback.
          </p>

          <button
            className="btn btn-primary"
            onClick={scrollToSetup}
          >
            Start Interview
          </button>

        </div>

      </div>

    </section>
  );
}

export default Hero;