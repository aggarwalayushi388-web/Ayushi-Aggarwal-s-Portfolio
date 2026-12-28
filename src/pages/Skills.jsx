import { motion } from "framer-motion";

const skills = [
  {
    title: "Frontend Development",
    number: "01",
    icon: "✦",
    description: "Creating responsive and interactive user interfaces.",
    items: [
      { name: "HTML5", color: "#e34f26" },
      { name: "CSS3", color: "#1572b6" },
      { name: "JavaScript", color: "#f7df1e" },
      { name: "React.js", color: "#61dafb" },
      { name: "Bootstrap", color: "#a855f7" },
    ],
  },
  {
    title: "Backend Development",
    number: "02",
    icon: "⌘",
    description: "Building APIs and connecting web applications with databases.",
    items: [
      { name: "Node.js", color: "#68a063" },
      { name: "Express.js", color: "#ffffff" },
      { name: "MongoDB", color: "#47a248" },
      { name: "Postman", color: "#ff6c37" },
    ],
  },
  {
    title: "Tools & Deployment",
    number: "03",
    icon: "↗",
    description: "Version control, deployment and managing live websites.",
    items: [
      { name: "Git", color: "#f05032" },
      { name: "GitHub", color: "#ffffff" },
      { name: "Vercel", color: "#ffffff" },
      { name: "Render", color: "#46e3b7" },
    ],
  },
  {
    title: "AI-Assisted Development",
    number: "04",
    icon: "✧",
    description: "Using AI tools to build, debug and improve web projects.",
    items: [
      { name: "OpenAI Codex", color: "#10a37f" },
      { name: "Claude", color: "#d97757" },
    ],
  },
];

function Skills() {
  return (
    <section className="skills-page">
      <div className="container">
        <motion.div
          className="skills-header"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="skills-label">
            <span></span> 02 / TECH STACK
          </span>

          <h1>
            Technologies I <br />
            <span>work with.</span>
          </h1>

          <p>
            From designing responsive interfaces to developing
            full-stack applications and deploying them live.
          </p>
        </motion.div>

        <div className="skills-grid">
          {skills.map((group, index) => (
            <motion.div
              key={group.title}
              className="skill-card"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.12,
              }}
            >
              <div className="skill-card-top">
                <span className="skill-group-icon">
                  {group.icon}
                </span>

                <span className="skill-number">
                  / {group.number}
                </span>
              </div>

              <h2>{group.title}</h2>

              <p>{group.description}</p>

              <div className="skill-items">
                {group.items.map((item) => (
                  <div
                    className="skill-item"
                    key={item.name}
                  >
                    <span
                      className="skill-dot"
                      style={{
                        background: item.color,
                        color: item.color,
                      }}
                    ></span>

                    <span>{item.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="skills-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span>ALWAYS LEARNING.</span>
          <span>ALWAYS BUILDING.</span>
          <span>ALWAYS IMPROVING.</span>
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;