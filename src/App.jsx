import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const projectDetails = [
  {
    title: "Video Highlight Reel",
    label: "Momentum Stories",
    tag: "Video Editing",
    description:
      "High-energy edits showcasing event highlights with dynamic transitions, motion graphics, and sound design tuned for social virality.",
  },
  {
    title: "Product Launch Microsite",
    label: "Launch Velocity",
    tag: "Full Stack",
    description:
      "Single-page launch platform engineered with optimized React components, API-driven content, and dazzling animation cues.",
  },
  {
    title: "Social Media Campaign",
    label: "Neon Pulse",
    tag: "Creative Direction",
    description:
      "Series of episodic shorts crafted for multi-platform release, balanced color grading, kinetic typography, and storytelling arcs.",
  },
  {
    title: "Analytics Dashboard UI",
    label: "Signal Sync",
    tag: "UI/UX",
    description:
      "Responsive dashboard interface with real-time data visualization, accessible controls, and immersive dark-mode theming.",
  },
];

const testimonials = [
  {
    quote:
      "Abhay fuses design intuition with seriously reliable engineering. Our product launch site was lightweight, fast, and visually electric.",
    name: "Riya Sharma",
    role: "Producer, Corementores",
  },
  {
    quote:
      "From rough footage to finishing touches, his edits brought narrative clarity and cinematic punch. Delivery was ahead of schedule.",
    name: "Arjun Patel",
    role: "Creative Director",
  },
  {
    quote:
      "A rare blend of full-stack thinking and storytelling instincts. Abhay anticipates challenges and ships solutions that feel effortless.",
    name: "Priya Verma",
    role: "Startup Founder",
  },
];

const editingSuite = [
  "Adobe Premiere Pro",
  "After Effects",
  "DaVinci Resolve",
  "CapCut Pro",
];

const developerStack = [
  "HTML5 & CSS3",
  "JavaScript & React",
  "TailwindCSS",
  "Node.js & Express.js",
  "MySQL & MongoDB",
];

const services = [
  {
    category: "Editing",
    title: "Narrative-Driven Video Production",
    description:
      "From ideation to final cut, I blend rhythm, pacing, and motion design to deliver edits that stick in memory and stop the scroll.",
    deliverables: [
      "High-energy highlight reels",
      "Color grading & sound design",
      "Social-first aspect ratios",
    ],
  },
  {
    category: "Web",
    title: "Full Stack Product Engineering",
    description:
      "Modular architecture, pixel-polished interfaces, and API-first thinking. Crafted to ship fast and scale with confidence.",
    deliverables: ["React & Next.js builds", "Node.js / Express services", "Performance & accessibility sweeps"],
  },
  {
    category: "Strategy",
    title: "Launch Campaign Strategy",
    description:
      "Cohesive storytelling across platforms with analytics-backed decisions. Every concept builds toward measurable impact.",
    deliverables: [
      "Creative moodboards",
      "Content calendars",
      "Automation & reporting setup",
    ],
  },
];

const metricHighlights = [
  {
    label: "Projects Delivered",
    value: 48,
    suffix: "+",
    description: "Multi-format launches shipped with iterative delivery.",
  },
  {
    label: "Avg. Client Rating",
    value: 4.9,
    suffix: "/5",
    description: "Consistent praise for clarity, communication, and craft.",
  },
  {
    label: "Turnaround Boost",
    value: 32,
    suffix: "%",
    description: "Workflow automation shaving days off production timelines.",
  },
  {
    label: "Retention",
    value: 92,
    suffix: "%",
    description: "Partners who come back for second and third collaborations.",
  },
];

const processSteps = [
  {
    stage: "01",
    title: "Discovery Sprint",
    description:
      "Understand goals, success metrics, and narrative arcs through collaborative workshops and quick research sprints.",
    outputs: ["Creative direction deck", "Technical roadmap"],
  },
  {
    stage: "02",
    title: "Design & Prototype",
    description:
      "Sketch interfaces, motion tests, and storytelling beats. Iterate fast with feedback loops before moving into production.",
    outputs: ["Interactive prototypes", "Motion styleframes"],
  },
  {
    stage: "03",
    title: "Build & Edit",
    description:
      "Ship production-ready code and cinematic edits with an emphasis on performance, accessibility, and audience retention.",
    outputs: ["Tested releases", "Platform-ready renders"],
  },
  {
    stage: "04",
    title: "Launch & Learn",
    description:
      "Deploy, monitor, and optimize. Translate analytics into action items to keep momentum growing after day one.",
    outputs: ["Analytics dashboard", "Iteration plan"],
  },
];

const studioHighlights = [
  "Dual monitor setup calibrated for both color-accurate editing and coding sprints.",
  "Local render farm leveraging GPU acceleration for rapid iteration.",
  "Automations that sync briefs, footage, and commits in a single command.",
];

const projectTypeOptions = [
  "Video Editing Sprint",
  "Web/App Build",
  "Hybrid Production",
  "Strategy & Consultation",
  "Something Else",
];

const socialChannelOptions = [
  "Instagram",
  "YouTube",
  "LinkedIn",
  "GitHub",
  "Behance",
  "Dribbble",
  "Twitter / X",
];

function App() {
  const [activeProject, setActiveProject] = useState(null);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [metricValues, setMetricValues] = useState(metricHighlights.map(() => 0));
  const [metricsAnimated, setMetricsAnimated] = useState(false);
  const modalCloseRef = useRef(null);
  const triggerRef = useRef(null);
  const metricsRef = useRef(null);

  const year = useMemo(() => new Date().getFullYear(), []);
  const numberFormatter = useMemo(() => new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 }), []);

  const closeModal = useCallback(() => {
    setActiveProject(null);
    if (triggerRef.current) {
      triggerRef.current.focus();
    }
  }, []);

  const openModal = useCallback((project, target) => {
    triggerRef.current = target;
    setActiveProject(project);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeModal]);

  useEffect(() => {
    if (activeProject && modalCloseRef.current) {
      modalCloseRef.current.focus();
    }
  }, [activeProject]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 6500);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setMetricsAnimated(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.35 }
    );

    if (metricsRef.current) {
      observer.observe(metricsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!metricsAnimated) {
      return;
    }

    let animationFrame = 0;
    let start = 0;

    const animate = (timestamp) => {
      if (!start) {
        start = timestamp;
      }

      const progress = Math.min((timestamp - start) / 1400, 1);

      setMetricValues(
        metricHighlights.map((metric) => {
          const value = metric.value;
          const animatedValue = value * progress;
          if (Number.isInteger(value)) {
            return Math.round(animatedValue);
          }
          return Math.round(animatedValue * 10) / 10;
        })
      );

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [metricsAnimated]);

  return (
    <div className="page">
      <header className="hero" id="top">
        <div className="container hero__grid">
          <div className="hero__content">
            <p className="hero__eyebrow">@abhayd95</p>
            <h1 className="hero__title">Abhay Tiwari</h1>
            <p className="hero__subtitle text-gradient">
              Passionate Full Stack Developer &amp; Creative Video Editor
            </p>
            <p className="hero__tagline">Coding my way through life.</p>
            <div className="hero__actions">
              <a className="button" href="#portfolio">
                View Portfolio
              </a>
              <a className="button button--ghost" href="#contact">
                Book an Editing Session
              </a>
            </div>
          </div>
          <div className="hero__visual" aria-hidden="true">
            <article className="hero__portrait">
              <div className="hero__portrait-image">
                <img src="/profile.jpg" alt="Abhay Tiwari" />
              </div>
              <div className="hero__portrait-body">
                <span className="hero__badge">Corementores Pvt. Ltd.</span>
                <h2 className="hero__portrait-name">Abhay Tiwari</h2>
                <p className="hero__portrait-role">Full Stack Developer · Creative Video Editor</p>
                <p className="hero__portrait-quote">
                  “I build seamless web experiences and cinematic edits that keep stories moving.”
                </p>
              </div>
            </article>
          </div>
        </div>
      </header>

      <div className="divider" aria-hidden="true"></div>

      <section className="about" id="about">
        <div className="container">
          <div className="about__content">
            <div>
              <h2 className="section-title">About Abhay</h2>
              <p className="about__lead">
                Based in Jaunpur and crafting at Corementores Pvt. Ltd., Abhay Tiwari blends full-stack prowess with
                creative storytelling. From dynamic interfaces to polished edits, he explores how AI, cybersecurity, and
                immersive design can accelerate human impact.
              </p>
            </div>
            <div className="about__highlights">
              <div className="about__highlight">
                <h3 className="about__highlight-title">Full-Stack Vision</h3>
                <p>
                  Pursuing seamless end-to-end experiences—designing interfaces, engineering resilient systems, and
                  refining every pixel for performance.
                </p>
              </div>
              <div className="about__highlight">
                <h3 className="about__highlight-title">Creative Storytelling</h3>
                <p>
                  From quick social hits to long-form narratives, Abhay uses editing to amplify emotion and deliver
                  cinematic momentum.
                </p>
              </div>
              <div className="about__highlight">
                <h3 className="about__highlight-title">Lifelong Learner</h3>
                <p>
                  Constantly exploring Next.js, advanced backend patterns, and the intersection of AI and cybersecurity
                  to stay ahead of the curve.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="skills" id="skills">
        <div className="container">
          <h2 className="section-title">Skill Arsenal</h2>
          <p className="section-subtitle">
            Powering impactful visuals and robust applications with a dual-toolkit built for speed, precision, and
            innovation.
          </p>
          <div className="skills__grid">
            <article className="skills__group">
              <h3 className="skills__title">
                <span className="skills__icon" aria-hidden="true">
                  🎬
                </span>
                Editing Suite
              </h3>
              <ul className="skills__list">
                {editingSuite.map((skill) => (
                  <li className="skills__item" key={skill}>
                    <span className="skills__bullet"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
            <article className="skills__group">
              <h3 className="skills__title">
                <span className="skills__icon" aria-hidden="true">
                  💻
                </span>
                Developer Stack
              </h3>
              <ul className="skills__list">
                {developerStack.map((skill) => (
                  <li className="skills__item" key={skill}>
                    <span className="skills__bullet"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="metrics" id="impact">
        <div className="container">
          <div className="metrics__header">
            <h2 className="section-title">Measured Impact</h2>
            <p className="section-subtitle">
              Each build, cut, and campaign is tracked against clear metrics. Here are a few wins partners return for.
            </p>
          </div>
          <div className="metrics__grid" ref={metricsRef}>
            {metricHighlights.map((metric, index) => (
              <article className="metric" key={metric.label}>
                <div className="metric__value">
                  <span>
                    {numberFormatter.format(metricValues[index])}
                    <span className="metric__suffix">{metric.suffix}</span>
                  </span>
                </div>
                <h3 className="metric__label">{metric.label}</h3>
                <p className="metric__description">{metric.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="services" id="services">
        <div className="container">
          <h2 className="section-title">Signature Services</h2>
          <p className="section-subtitle">
            Lean squads, ambitious founders, and established brands partner with Abhay to move from concept to launch in
            record time.
          </p>
          <div className="services__grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <div className="service-card__header">
                  <span className="service-card__eyebrow">{service.category}</span>
                  <h3 className="service-card__title">{service.title}</h3>
                </div>
                <p className="service-card__description">{service.description}</p>
                <ul className="service-card__list">
                  {service.deliverables.map((deliverable) => (
                    <li key={deliverable}>
                      <span className="service-card__bullet" aria-hidden="true"></span>
                      {deliverable}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="process" id="process">
        <div className="container process__grid">
          <div className="process__intro">
            <h2 className="section-title">Workflow Blueprint</h2>
            <p className="section-subtitle">
              A transparent, collaborative production flow keeps stakeholders aligned and reduces last-minute surprises.
            </p>
            <div className="process__cta">
              <p>
                Every phase closes with a retro and handoff checklist. You always know what shipped, what’s next, and
                who’s accountable.
              </p>
              <a className="button button--ghost" href="#contact">
                Schedule a Discovery Call
              </a>
            </div>
          </div>
          <div className="process__timeline">
            {processSteps.map((step) => (
              <article className="process-step" key={step.stage}>
                <div className="process-step__marker" aria-hidden="true">
                  {step.stage}
                </div>
                <div className="process-step__body">
                  <h3 className="process-step__title">{step.title}</h3>
                  <p className="process-step__description">{step.description}</p>
                  <ul className="process-step__outputs">
                    {step.outputs.map((output) => (
                      <li key={output}>{output}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="portfolio" id="portfolio">
        <div className="container">
          <h2 className="section-title">Signature Work</h2>
          <p className="section-subtitle">
            Dive into a curated mix of editing reels and full-stack builds. Each project card expands to reveal deeper
            context, deliverables, and impact.
          </p>
          <div className="portfolio__grid" role="list">
            {projectDetails.map((project) => (
              <article
                key={project.title}
                className="portfolio__card"
                role="button"
                tabIndex={0}
                onClick={(event) => openModal(project, event.currentTarget)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    openModal(project, event.currentTarget);
                  }
                }}
              >
                <div className="portfolio__thumb">{project.title}</div>
                <div className="portfolio__body">
                  <h3 className="portfolio__title">{project.label}</h3>
                  <span className="portfolio__tag">{project.tag}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="studio" id="studio">
        <div className="container studio__grid">
          <div className="studio__visual" aria-hidden="true">
            <div className="studio__badge">Hybrid Studio</div>
            <div className="studio__card studio__card--primary">
              <span className="studio__card-label">Video Lab</span>
              <p>4K workflows, kinetic typography, and immersive soundscapes rendered on demand.</p>
            </div>
            <div className="studio__card studio__card--secondary">
              <span className="studio__card-label">Dev Ops</span>
              <p>CI-ready environments, automated testing, and deployment scripts within reach.</p>
            </div>
          </div>
          <div className="studio__content">
            <h2 className="section-title">Inside the Playground</h2>
            <p className="studio__lead">
              The workstation is tuned for momentum. Whether it’s stitching together high-energy edits or shipping
              resilient digital products, the tools stay invisible so the craft can shine.
            </p>
            <ul className="studio__list">
              {studioHighlights.map((highlight) => (
                <li key={highlight}>
                  <span className="studio__bullet" aria-hidden="true"></span>
                  {highlight}
                </li>
              ))}
            </ul>
            <div className="studio__actions">
              <a
                className="button"
                href="https://drive.google.com/drive/folders/1Wca8-Vg0AyCInNRHe8FMA661B1Nyiugc?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Editing Showreel
              </a>
              <a
                className="button button--ghost"
                href="https://github.com/abhayd95"
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="testimonials" id="testimonials">
        <div className="container">
          <h2 className="section-title">Trusted Voice</h2>
          <p className="section-subtitle">
            Collaborators and clients speak to Abhay's seamless collaboration, high-energy execution, and dedication to
            quality.
          </p>
          <div className="testimonials__carousel" aria-live="polite">
            <div
              className="testimonials__track"
              style={{ transform: `translateX(-${testimonialIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <article className="testimonial" data-index={index} key={testimonial.name}>
                  <p className="testimonial__quote">
                    <span aria-hidden="true">&ldquo;</span>
                    {testimonial.quote}
                    <span aria-hidden="true">&rdquo;</span>
                  </p>
                  <div className="testimonial__meta">
                    <span>{testimonial.name}</span>
                    <span>{testimonial.role}</span>
                  </div>
                </article>
              ))}
            </div>
            <div className="testimonials__dots" role="tablist" aria-label="Testimonials">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className="testimonials__dot"
                  type="button"
                  role="tab"
                  aria-current={testimonialIndex === index}
                  onClick={() => setTestimonialIndex(index)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setTestimonialIndex(index);
                    }
                  }}
                ></button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="container">
          <h2 className="section-title">Let’s Collaborate</h2>
          <p className="section-subtitle">
            Ready to launch a project or need an editing expert on deck? Reach out with the details and Abhay will
            respond within 24 hours.
          </p>
          <div className="contact__grid">
            <form
              className="contact__form"
              aria-label="Contact form"
              action="https://formspree.io/f/xanlrggn"
              method="POST"
            >
              <div className="form__field">
                <label className="form__label" htmlFor="name">
                  Name
                </label>
                <input className="form__input" type="text" id="name" name="name" placeholder="Your name" required />
              </div>
              <div className="form__field">
                <label className="form__label" htmlFor="email">
                  Email
                </label>
                <input
                  className="form__input"
                  type="email"
                  id="email"
                  name="_replyto"
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div className="form__field">
                <label className="form__label" htmlFor="project">
                  Project Type
                </label>
                <select className="form__input form__select" id="project" name="project" defaultValue="">
                  <option value="" disabled>
                    Select a project focus
                  </option>
                  {projectTypeOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form__field">
                <label className="form__label" htmlFor="social">
                  Preferred Social Channel
                </label>
                <select className="form__input form__select" id="social" name="social" defaultValue="">
                  <option value="" disabled>
                    Where should updates land?
                  </option>
                  {socialChannelOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form__field">
                <label className="form__label" htmlFor="message">
                  Project Brief
                </label>
                <textarea
                  className="form__textarea"
                  id="message"
                  name="message"
                  placeholder="Share your timeline, deliverables, inspiration..."
                  required
                ></textarea>
              </div>
              <input type="hidden" name="_subject" value="New project inquiry from portfolio" />
              <button className="button" type="submit">
                Send Message
              </button>
            </form>
            <aside className="contact__aside">
              <article className="contact__card">
                <h3 className="skills__title" style={{ marginBottom: "0.5rem" }}>
                  <span className="skills__icon" aria-hidden="true">
                    ⚡
                  </span>
                  Quick Connect
                </h3>
                <p>
                  Prefer a fast hello? Ping Abhay on social channels or explore ongoing experiments and repositories.
                </p>
                <div className="contact__socials">
                  <a
                    className="social-badge"
                    href="https://www.instagram.com/abhay_d95/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                  >
                    <span aria-hidden="true">📸</span>
                    Instagram
                  </a>
                  <a
                    className="social-badge"
                    href="https://github.com/abhayd95"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                  >
                    <span aria-hidden="true">💻</span>
                    GitHub
                  </a>
                </div>
              </article>
            </aside>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer__grid">
          <div>
            <h4 className="section-title" style={{ fontSize: "1.1rem", marginBottom: "1rem" }}>
              Stay Inspired
            </h4>
            <p className="footer__quote">“Code is my craft, and editing is my art.”</p>
          </div>
          <nav className="footer__links" aria-label="Footer">
            <a href="#top">Top</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#impact">Impact</a>
            <a href="#services">Services</a>
            <a href="#process">Process</a>
            <a href="#studio">Studio</a>
            <a href="#portfolio">Portfolio</a>
            <a href="#testimonials">Testimonials</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
        <div className="container">
          <p className="footer__copy">© {year} Abhay Tiwari. All rights reserved.</p>
        </div>
      </footer>

      {activeProject && (
        <div
          className="modal modal--active"
          role="dialog"
          aria-modal="true"
          onClick={(event) => {
            if (event.target.classList.contains("modal")) {
              closeModal();
            }
          }}
        >
          <div className="modal__content">
            <button
              ref={modalCloseRef}
              className="modal__close"
              type="button"
              aria-label="Close portfolio detail"
              onClick={closeModal}
            >
              ×
            </button>
            <h3 className="section-title" style={{ marginBottom: "1.5rem" }}>
              {activeProject.title}
            </h3>
            <p>{activeProject.description}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

