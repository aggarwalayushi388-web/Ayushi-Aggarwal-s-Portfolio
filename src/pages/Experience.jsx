import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const experience = [
  {
    number: "01",
    title: "Web Development & Technical Teaching",
    organization: "SRCS Infotech / Hartron Skill Centre",
    description:
      "Developing responsive websites, working on frontend and backend functionality, and supporting students in their technical learning.",
    tags: ["React", "Node.js", "MongoDB", "Teaching"],
  },
  {
    number: "02",
    title: "Client Website Development",
    organization: "Independent Projects",
    description:
      "Building websites based on client requirements, from initial interface design to backend integration and deployment.",
    tags: ["Full Stack", "REST APIs", "Deployment"],
  },
];

function Experience() {
  return (
    <section className="page-section">
      <div className="container">
        <span className="section-label">03 / EXPERIENCE</span>

        <h1 className="page-title">
          Learning by <span>building.</span>
        </h1>

        <p className="page-description">
          Turning technical knowledge into real-world
          professional experience.
        </p>

        <div className="experience-list">
          {experience.map((item, index) => (
            <motion.article
              key={item.title}
              className="content-panel experience-card"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
            >
              <span className="panel-number">
                {item.number}
              </span>

              <div>
                <h2>{item.title}</h2>
                <h3>{item.organization}</h3>
                <p>{item.description}</p>

                <div className="tag-list">
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <Link to="/projects" className="primary-btn">
          Explore Projects <ArrowUpRight size={20} />
        </Link>
      </div>
    </section>
  );
}

export default Experience;