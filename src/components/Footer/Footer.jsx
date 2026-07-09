import "./Footer.css";
import { SITE_CONFIG } from "../../utils/siteConfig";

function Footer() {
  return (
    <footer id="about" className="footer">

      <div className="container">

        <div className="footer-grid">

          {/* About */}

          <div>

            <h3>AI Interview Coach</h3>

            <p>
              Practice smarter. Build confidence.
              Crack your next interview with AI-powered
              mock interviews and personalized feedback.
            </p>

            <br />

            <p>
              © 2026 Built by
            </p>

            <h4>
              Epuri Charan Teja
            </h4>

            <p className="developer-role">
              Aspiring Front End Developer ||
              Full Stack Developer
            </p>

            <br />

            <p>
              Developed using React, Groq AI API,
              JavaScript, HTML5, CSS3,
              Axios and React Icons.
            </p>

          </div>

          {/* Project */}

          <div>

            <h3>Project</h3>

            <a
              href={SITE_CONFIG.project.documentation}
              target="_blank"
              rel="noreferrer"
            >
              Documentation
            </a>

            <a
              href={SITE_CONFIG.project.githubRepository}
              target="_blank"
              rel="noreferrer"
            >
              GitHub Repository
            </a>

          </div>

          {/* Connect */}

          <div>

            <h3>Connect</h3>

            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <a
              href={SITE_CONFIG.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>

          </div>

          {/* Portfolio */}

          <div>

            <h3>Explore Portfolios</h3>

            <a
              href={SITE_CONFIG.portfolios.django}
              target="_blank"
              rel="noreferrer"
            >
              Django Portfolio
            </a>

            <a
              href={SITE_CONFIG.portfolios.react}
              target="_blank"
              rel="noreferrer"
            >
              React Portfolio
            </a>

            <a
              href={SITE_CONFIG.portfolios.flask}
              target="_blank"
              rel="noreferrer"
            >
              Flask Portfolio
            </a>

          </div>

        </div>

        <div className="footer-bottom">

          Made with 💕 by Charan Teja Epuri

        </div>

      </div>

    </footer>
  );
}

export default Footer;