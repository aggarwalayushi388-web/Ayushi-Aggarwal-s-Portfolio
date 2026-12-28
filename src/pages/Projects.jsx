import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Layers3,
} from "lucide-react";

const projects = [
  {
    number: "01",
    title: "SRCS Infotech",
    category: "EDUCATION WEBSITE",
    image: "/SRCS Web.png",
    description:
      "A responsive education platform featuring course information, enquiry forms and backend integration.",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
    ],
    live: "https://www.srcsinfotech.in/",
    status: "Live Website",
  },
  {
    number: "02",
    title: "Om Hardware & Plywood",
    category: "BUSINESS & E-COMMERCE",
    image: "/Om hardware and plywood web.png",
    description:
      "A premium hardware and plywood business website with product categories, shopping functionality and an admin panel in development.",
    technologies: [
      "React",
      "Node.js",
      "MongoDB",
    ],
    status: "In Development",
  },
];

function Projects() {
  return (
    <section className="page-section">
      <div className="container">
        <span className="section-label">04 / SELECTED WORK</span>

        <h1 className="page-title">
          Ideas turned into <span>reality.</span>
        </h1>

        <p className="page-description">
          A collection of websites built with purpose,
          functionality and attention to detail.
        </p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              className="project-card"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
            >
              <div className="project-image">
                <img
                  src={project.image}
                  alt={`${project.title} website`}
                />

                <span className="project-index">
                  {project.number}
                </span>
              </div>

              <div className="project-content">
                <span className="section-label">
                  {project.category}
                </span>

                <h2>{project.title}</h2>
                <p>{project.description}</p>

                <div className="tag-list">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                {project.live ? (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    Visit Website <ArrowUpRight size={20} />
                  </a>
                ) : (
                  <span className="project-status">
                    <Layers3 size={18} />
                    {project.status}
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;