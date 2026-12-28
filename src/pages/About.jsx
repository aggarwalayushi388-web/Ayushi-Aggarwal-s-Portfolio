import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const features = [
  {
    number: "01",
    icon: "⌘",
    title: "Clean Development",
    description:
      "Reusable components, responsive layouts and maintainable code.",
  },
  {
    number: "02",
    icon: "◇",
    title: "Full Stack Solutions",
    description:
      "Frontend, backend, database integration and deployment.",
  },
  {
    number: "03",
    icon: "↗",
    title: "Real-world Experience",
    description:
      "Client projects, practical problem solving and live websites.",
  },
];

function About() {
  return (
    <section className="about-page">
      <div className="container about-container">
        <motion.div
          className="about-header"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="about-label">
            <span></span> 01 / ABOUT ME
          </span>

          <h1>
            More than <br />
            <span>just code.</span>
          </h1>

          <p>
            I'm Ayushi Aggarwal, a Full Stack Developer
            who enjoys transforming ideas into functional
            and meaningful digital experiences.
          </p>
        </motion.div>

        <div className="about-layout">
          <motion.div
            className="about-journey"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="about-small-label">
              MY JOURNEY
            </span>

            <h2>Turning ideas into reality.</h2>

            <p>
              My journey began with frontend development
              and gradually expanded into backend development,
              databases and website deployment.
            </p>

            <p>
              I have worked on real client websites,
              including SRCS Infotech and Om Hardware & Plywood.
              I focus on creating websites that are visually
              attractive, practical and easy to use.
            </p>

            <p>
              I also explore AI-assisted development tools
              such as Codex and Claude to improve my workflow
              and solve development challenges.
            </p>

            <Link to="/contact" className="about-btn">
              Let's Connect <span>↗</span>
            </Link>
          </motion.div>

          <div className="about-features">
            {features.map((feature, index) => (
              <motion.div
                className="about-feature-card"
                key={feature.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                }}
              >
                <div className="about-feature-top">
                  <span className="about-feature-icon">
                    {feature.icon}
                  </span>

                  <span className="about-feature-number">
                    / {feature.number}
                  </span>
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          className="about-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <span>LEARN.</span>
          <span>BUILD.</span>
          <span>GROW.</span>
        </motion.div>
      </div>
    </section>
  );
}

export default About;