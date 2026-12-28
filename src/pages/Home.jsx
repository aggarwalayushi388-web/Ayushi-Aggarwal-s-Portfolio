import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Download,
  Code2,
  Server,
  Globe2,
  LayoutTemplate,
  Database,
  Rocket,
} from "lucide-react";

const slides = [
  {
    intro: "Hi, I'm Ayushi Aggarwal",
    title: "Full Stack",
    highlight: "Web Developer.",
    description:
      "I build modern, scalable and meaningful digital experiences — from beautiful interfaces to powerful backend systems and deployment.",
    primaryText: "Explore My Work",
    primaryLink: "#projects",
  },
  {
    intro: "Turning ideas into reality",
    title: "Design. Develop.",
    highlight: "Deploy.",
    description:
      "From responsive frontend interfaces to backend integration and live deployment, I create complete web solutions that make an impact.",
    primaryText: "View My Projects",
    primaryLink: "#projects",
  },
];

const services = [
  {
    number: "01",
    icon: LayoutTemplate,
    title: "Frontend Development",
    description:
      "Modern, responsive and interactive interfaces built with React and attention to user experience.",
    tags: ["React", "JavaScript", "CSS"],
  },
  {
    number: "02",
    icon: Server,
    title: "Backend Development",
    description:
      "Server-side applications, REST APIs and database integration for dynamic websites.",
    tags: ["Node.js", "Express", "MongoDB"],
  },
  {
    number: "03",
    icon: Globe2,
    title: "Complete Web Solutions",
    description:
      "From the initial idea to a live website, including development, integration and deployment.",
    tags: ["Full Stack", "Deployment", "Git"],
  },
];

const projects = [
  {
    number: "01",
    title: "SRCS Infotech",
    category: "EDUCATION PLATFORM",
    description:
      "A professional education website featuring courses, certifications and student enquiries.",
    image: "/SRCS Web.png",
    tags: ["React", "Node.js", "MongoDB"],
    link: "https://www.srcsinfotech.in/",
    status: "Live Website",
  },
  {
    number: "02",
    title: "Om Hardware & Plywood",
    category: "BUSINESS WEBSITE",
    description:
      "A premium business website featuring product categories and customer enquiries.",
    image: "/Om hardware and plywood web.png",
    tags: ["React", "Express", "MongoDB"],
    link: "",
    status: "In Development",
  },
  {
    number: "03",
    title: "Xntrova Clone",
    category: "FRONTEND DEVELOPMENT",
    description:
      "A frontend project focused on recreating modern website layouts and responsive interfaces.",
    image: "/Xntrova.png",
    tags: ["React", "CSS", "JavaScript"],
    link: "",
    status: "Frontend Project",
  },
];

const process = [
  {
    number: "01",
    icon: Code2,
    title: "Understand",
    description:
      "Understand the requirements, audience and purpose of the website.",
  },
  {
    number: "02",
    icon: LayoutTemplate,
    title: "Design & Develop",
    description:
      "Create responsive interfaces and build the required functionality.",
  },
  {
    number: "03",
    icon: Database,
    title: "Integrate & Test",
    description:
      "Connect APIs and databases, then test the complete experience.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Deploy",
    description:
      "Launch the website and make it ready for real users.",
  },
];

const particles = Array.from({ length: 25 }, (_, i) => ({
  left: `${(i * 37 + 11) % 100}%`,
  top: `${(i * 53 + 17) % 100}%`,
  size: `${2 + (i % 3)}px`,
  duration: `${5 + (i % 6)}s`,
  delay: `${-(i % 5)}s`,
}));

const sectionAnimation = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.6 },
};

const resumePath = "/Ayushi's Resume.pdf";

function Home() {
  const [activeSlide, setActiveSlide] = useState(0);

  const slide = slides[activeSlide];

  const nextSlide = () => {
    setActiveSlide(
      (previous) => (previous + 1) % slides.length
    );
  };

  const previousSlide = () => {
    setActiveSlide(
      (previous) =>
        (previous - 1 + slides.length) % slides.length
    );
  };

  return (
    <main className="home-page">

      {/* HERO SECTION */}

      <section className="hero" id="home">
        <div
          className="hero-background"
          aria-hidden="true"
        >
          <div className="background-image" />

          <div className="aurora aurora-one" />
          <div className="aurora aurora-two" />
          <div className="aurora aurora-three" />

          <div className="particles">
            {particles.map((particle, index) => (
              <span
                key={index}
                className="particle"
                style={{
                  "--left": particle.left,
                  "--top": particle.top,
                  "--size": particle.size,
                  "--duration": particle.duration,
                  "--delay": particle.delay,
                }}
              />
            ))}
          </div>

          <div className="background-overlay" />
        </div>

        <div className="container hero-grid">

          <div className="hero-content-wrapper">
            <div className="hero-content">

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.45 }}
                >
                  <div className="availability">
                    <span />
                    Available for opportunities
                  </div>

                  <p className="hero-intro">
                    {slide.intro}
                  </p>

                  <h1>
                    {slide.title}
                    <br />
                    <span>{slide.highlight}</span>
                  </h1>

                  <p className="hero-description">
                    {slide.description}
                  </p>

                  <div className="hero-buttons">

                    <a
                      href={slide.primaryLink}
                      className="primary-btn"
                    >
                      {slide.primaryText}
                      <ArrowUpRight size={20} />
                    </a>

                    {/* VIEW RESUME */}

                    <a
                      href={resumePath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="secondary-btn"
                    >
                      View Resume
                    </a>

                    {/* DOWNLOAD RESUME */}

                    <a
                      href={resumePath}
                      download="Ayushi's Resume.pdf"
                      className="icon-btn"
                      aria-label="Download resume"
                      title="Download Resume"
                    >
                      <Download size={20} />
                    </a>

                  </div>
                </motion.div>
              </AnimatePresence>

            </div>

            {/* SLIDER CONTROLS */}

            <div className="hero-slider-controls">

              <span className="slide-number">
                0{activeSlide + 1}
              </span>

              <div className="slide-indicators">
                {slides.map((item, index) => (
                  <button
                    key={item.title}
                    type="button"
                    className={
                      activeSlide === index ? "active" : ""
                    }
                    onClick={() => setActiveSlide(index)}
                    aria-label={`Go to slide ${index + 1}`}
                    aria-pressed={activeSlide === index}
                  />
                ))}
              </div>

              <span className="slide-number muted">
                0{slides.length}
              </span>

              <button
                type="button"
                className="slide-arrow"
                onClick={previousSlide}
                aria-label="Previous slide"
              >
                <ArrowLeft size={17} />
              </button>

              <button
                type="button"
                className="slide-arrow"
                onClick={nextSlide}
                aria-label="Next slide"
              >
                <ArrowRight size={17} />
              </button>

            </div>
          </div>

          {/* RIGHT SIDE PROFILE IMAGE */}

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="hero-visual-glow" />

            <div className="hero-profile">
              <img
                src="\ayushi-profile-blended.png"
                alt="Ayushi Aggarwal"
                className="hero-profile-image"
              />
            </div>

            <div className="hero-floating-tag">
              <span className="floating-dot" />
              Building Digital Experiences
            </div>
          </motion.div>

        </div>

        {/* TECHNOLOGY STRIP */}

        <div className="container hero-bottom">
          <span className="tech-label">
            MY TECH STACK
          </span>

          <div className="tech-list">
            <span>REACT.JS</span>
            <span>NODE.JS</span>
            <span>EXPRESS.JS</span>
            <span>MONGODB</span>
            <span>GIT & GITHUB</span>
          </div>
        </div>
      </section>

      {/* WHAT I BUILD */}

      <section className="home-section home-services">
        <div className="container">

          <motion.div
            className="home-section-heading"
            {...sectionAnimation}
          >
            <span className="home-eyebrow">
              WHAT I BUILD
            </span>

            <h2>
              Digital solutions.
              <br />
              <span>Built with purpose.</span>
            </h2>

            <p>
              I combine creative frontend development with
              practical backend functionality to build
              meaningful web experiences.
            </p>
          </motion.div>

          <div className="home-services-grid">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.article
                  className="home-service-card"
                  key={service.title}
                  {...sectionAnimation}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.12,
                  }}
                >
                  <div className="home-card-top">
                    <div className="home-service-icon">
                      <Icon size={25} />
                    </div>

                    <span>{service.number}</span>
                  </div>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <div className="home-tags">
                    {service.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SELECTED PROJECTS */}

      <section
        className="home-section home-work"
        id="projects"
      >
        <div className="container">

          <motion.div
            className="home-section-heading home-work-heading"
            {...sectionAnimation}
          >
            <div>
              <span className="home-eyebrow">
                SELECTED WORK
              </span>

              <h2>
                Ideas into
                <br />
                <span>real experiences.</span>
              </h2>
            </div>

            <p>
              A selection of websites and projects that
              represent my approach to development.
            </p>
          </motion.div>

          <div className="home-project-list">
            {projects.map((project, index) => (
              <motion.article
                className="home-project-card"
                key={project.title}
                {...sectionAnimation}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
              >
                <div className="home-project-image">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                  />

                  <span className="home-project-number">
                    / {project.number}
                  </span>
                </div>

                <div className="home-project-content">
                  <span className="home-project-category">
                    {project.category}
                  </span>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="home-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="home-project-link"
                    >
                      {project.status}
                      <ArrowUpRight size={17} />
                    </a>
                  ) : (
                    <span className="home-project-status">
                      {project.status}
                    </span>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* DEVELOPMENT PROCESS */}

      <section className="home-section home-process">
        <div className="container">

          <motion.div
            className="home-section-heading"
            {...sectionAnimation}
          >
            <span className="home-eyebrow">
              FROM CONCEPT TO LAUNCH
            </span>

            <h2>
              More than just
              <br />
              <span>writing code.</span>
            </h2>

            <p>
              A thoughtful development process helps turn
              an idea into a useful digital product.
            </p>
          </motion.div>

          <div className="home-process-grid">
            {process.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  className="home-process-card"
                  key={step.title}
                  {...sectionAnimation}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                  }}
                >
                  <span className="home-process-number">
                    {step.number}
                  </span>

                  <Icon size={28} />

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}

      <section className="home-contact-section">
        <div className="container">

          <motion.div
            className="home-contact-banner"
            {...sectionAnimation}
          >
            <div className="home-contact-glow" />

            <div className="home-contact-content">

              <span className="home-eyebrow">
                HAVE SOMETHING IN MIND?
              </span>

              <h2>
                Let's build something
                <br />
                <span>worth experiencing.</span>
              </h2>

              <p>
                Have a website idea or a digital project?
                Let's turn it into something real.
              </p>

              <a
                href="/contact"
                className="home-cta-button"
              >
                Let's Talk
                <ArrowUpRight size={21} />
              </a>
            </div>

            <div
              className="home-contact-decoration"
              aria-hidden="true"
            >
              {"</>"}
            </div>
          </motion.div>
        </div>
      </section>

    </main>
  );
}

export default Home;