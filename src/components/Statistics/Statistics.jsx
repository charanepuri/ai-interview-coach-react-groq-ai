import "./Statistics.css";

const stats = [
  {
    value: "10K+",
    label: "Practice Sessions",
  },
  {
    value: "95%",
    label: "Success Rate",
  },
  {
    value: "24/7",
    label: "AI Ready",
  },
  {
    value: "6+",
    label: "Languages Supported",
  },
];

function Statistics() {
  return (
    <section id="statistics">

      <div className="container">

        <h2 className="section-title text-center">
          Trusted by Future Professionals
        </h2>

        <p className="section-subtitle text-center">
          Build confidence with AI-powered interview practice.
        </p>

        <div className="stats-grid">

          {stats.map((item, index) => (
            <div className="stat-card" key={index}>

              <h3>{item.value}</h3>

              <p>{item.label}</p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Statistics;