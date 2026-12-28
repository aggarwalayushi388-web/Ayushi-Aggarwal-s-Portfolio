import { useState } from "react";
import { motion } from "framer-motion";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    interest: "Website Development",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappMessage = `
Hello Ayushi!

I have an enquiry regarding your services.

Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Interested In: ${formData.interest}
Message: ${formData.message}
    `.trim();

    const whatsappURL =
      `https://wa.me/917404779615?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(
      whatsappURL,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section className="contact-page">
      <div className="container contact-container">

        {/* LEFT SIDE */}
        <motion.div
          className="contact-intro"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="contact-label">
            <span></span> 05 / LET'S CONNECT
          </span>

          <h1>
            Have an idea?
            <br />
            <span>Let's build it.</span>
          </h1>

          <p className="contact-description">
            I'm Ayushi Aggarwal, a Full Stack Developer.
            Let's turn your ideas into modern, responsive
            and meaningful digital experiences.
          </p>

          <div className="contact-direct-info">
            <a href="mailto:ayushiweb59@gmail.com">
              <span>✉</span>

              <div>
                <small>Email Me</small>
                <p>ayushiweb59@gmail.com</p>
              </div>
            </a>

            <a href="tel:+917404779615">
              <span>☎</span>

              <div>
                <small>Call Me</small>
                <p>+91 74047 79615</p>
              </div>
            </a>
          </div>

          <div className="contact-profile-links">
            <a
              href="https://github.com/aggarwalayushi388-web"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/ayushi-aggarwal-756722424"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </motion.div>

        {/* RIGHT SIDE - CONTACT FORM */}
        <motion.div
          className="contact-form-card"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.6,
            delay: 0.2,
          }}
        >
          <span className="contact-card-label">
            HAVE SOMETHING IN MIND?
          </span>

          <h2>Send me a message.</h2>

          <p className="contact-form-description">
            Fill out the form and send your enquiry
            directly through WhatsApp.
          </p>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >
            <div className="contact-form-row">

              <div className="contact-field">
                <label htmlFor="contact-name">
                  Full Name
                </label>

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-phone">
                  Phone Number
                </label>

                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  placeholder="Your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-email">
                Email Address
              </label>

              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="Your email address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-interest">
                Interested In
              </label>

              <select
                id="contact-interest"
                name="interest"
                value={formData.interest}
                onChange={handleChange}
              >
                <option>Website Development</option>
                <option>Frontend Development</option>
                <option>Full Stack Development</option>
                <option>Portfolio Website</option>
                <option>Business Website</option>
                <option>Collaboration</option>
                <option>Job Opportunity</option>
                <option>Other</option>
              </select>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">
                Your Message
              </label>

              <textarea
                id="contact-message"
                name="message"
                rows="4"
                placeholder="Tell me about your idea or project..."
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="whatsapp-submit-btn"
            >
              <span className="whatsapp-icon">
                <svg
                  viewBox="0 0 32 32"
                  width="23"
                  height="23"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.7c-2 0-3.9-.5-5.6-1.5l-.4-.2-3.9 1 1-3.8-.2-.4A10.7 10.7 0 1 1 16 26.7Zm5.9-8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1a8.7 8.7 0 0 1-2.6-1.6 9.7 9.7 0 0 1-1.8-2.3c-.2-.3 0-.5.1-.6l.5-.6.3-.5c.1-.2 0-.4 0-.6l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.4-1.1 1.1-1.1 2.7s1.1 3.1 1.3 3.3c.2.2 2.2 3.4 5.3 4.7.7.3 1.3.5 1.8.6.8.2 1.5.2 2 .1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.3.2-1.5-.1-.2-.3-.3-.6-.5Z" />
                </svg>
              </span>

              Send on WhatsApp
              <span className="whatsapp-arrow">↗</span>
            </button>

            <p className="contact-form-note">
              Your enquiry will open in WhatsApp for you to send.
            </p>
          </form>
        </motion.div>

      </div>
    </section>
  );
}

export default Contact;