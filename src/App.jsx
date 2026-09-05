import { useEffect, useRef, useState } from "react";
import "./App.css";
import profile from "./assets/profile.png";

const skills = [
  {
    name: "React",
    tag: "FRONTEND",
    type: "react",
    angle: -92,
  },
  {
    name: "JavaScript",
    tag: "LANGUAGE",
    type: "javascript",
    angle: -138,
  },
  {
    name: "HTML / CSS",
    tag: "WEB",
    type: "html",
    angle: 178,
  },
  {
    name: "Node.js",
    tag: "BACKEND",
    type: "node",
    angle: -43,
  },
  {
    name: "MongoDB",
    tag: "DATABASE",
    type: "mongo",
    angle: -2,
  },
  {
    name: "Express",
    tag: "API",
    type: "express",
    angle: 45,
  },
  {
    name: "Python",
    tag: "PROGRAMMING",
    type: "python",
    angle: 91,
  },
  {
    name: "Git",
    tag: "VERSION CONTROL",
    type: "git",
    angle: 138,
  },
];

const stats = [
  {
    value: "05+",
    label: "PROJECTS",
    icon: "folder",
  },
  {
    value: "02+",
    label: "YEARS",
    icon: "calendar",
  },
  {
    value: "08+",
    label: "TECH STACK",
    icon: "layers",
  },
  {
    value: "∞",
    label: "IDEAS",
    icon: "bulb",
  },
];

const projects = [
  {
    number: "01",
    title: "Coffee Ordering System",
    category: "WEB APPLICATION",
    description:
      "A responsive coffee ordering application designed to provide a smooth browsing, cart and checkout experience with a clean user interface.",
    tech: ["HTML", "CSS", "JavaScript"],
    type: "coffee",
    live: "https://parth-zadey.github.io/coffee-ordering-system/",
    github: "https://github.com/Parth-Zadey/coffee-ordering-system",
    image: `${import.meta.env.BASE_URL}projects/coffee.png`,
  },

  {
    number: "02",
    title: "Personal Portfolio",
    category: "PERSONAL PROJECT",
    description:
      "An interactive developer portfolio showcasing projects, technical skills, experience and a modern visual identity.",
    tech: ["React", "JavaScript", "CSS"],
    type: "portfolio",
    live: "",
    github: "https://github.com/Parth-Zadey/my-portfolio",
    image: `${import.meta.env.BASE_URL}projects/portfolio.png`,
  },

  {
    number: "03",
    title: "Women Safety Application",
    category: "SAFETY APPLICATION",
    description:
      "A safety-focused web application providing emergency SOS, live location sharing, trusted contacts, nearby police assistance and safer navigation.",
    tech: ["HTML", "CSS", "JavaScript", "Firebase"],
    type: "safety",
    live: "https://parth-zadey.github.io/women-safety-web-app/",
    github: "https://github.com/Parth-Zadey/women-safety-web-app",
    image: `${import.meta.env.BASE_URL}projects/women-safety.png`,
  },
];

const technicalSkills = [
  {
    number: "01",
    name: "React",
    type: "react",
    role: "FRONTEND",
    level: "ADVANCED",
    percentage: 88,
    description: "Building interactive and component-based user interfaces.",
  },
  {
    number: "02",
    name: "JavaScript",
    type: "javascript",
    role: "LANGUAGE",
    level: "ADVANCED",
    percentage: 90,
    description: "Creating dynamic interactions and application logic.",
  },
  {
    number: "03",
    name: "HTML / CSS",
    type: "html",
    role: "WEB",
    level: "ADVANCED",
    percentage: 92,
    description: "Creating responsive layouts and modern web interfaces.",
  },
  {
    number: "04",
    name: "Node.js",
    type: "node",
    role: "BACKEND",
    level: "INTERMEDIATE",
    percentage: 78,
    description: "Developing server-side applications and backend logic.",
  },
  {
    number: "05",
    name: "MongoDB",
    type: "mongo",
    role: "DATABASE",
    level: "INTERMEDIATE",
    percentage: 75,
    description: "Working with flexible document-based data storage.",
  },
  {
    number: "06",
    name: "Express",
    type: "express",
    role: "API",
    level: "INTERMEDIATE",
    percentage: 76,
    description: "Creating backend routes and REST-style APIs.",
  },
  {
    number: "07",
    name: "Python",
    type: "python",
    role: "PROGRAMMING",
    level: "INTERMEDIATE",
    percentage: 74,
    description: "Writing programming solutions and application logic.",
  },
  {
    number: "08",
    name: "Git",
    type: "git",
    role: "VERSION CONTROL",
    level: "INTERMEDIATE",
    percentage: 80,
    description: "Managing source code and development workflows.",
  },
];

/* =========================================================
   EXPERIENCE & JOURNEY DATA
========================================================= */

const journeyItems = [
  {
    number: "01",
    year: "2022 — 2026",
    type: "EDUCATION",
    title: "B.E. Electronics & Telecommunication",
    organization: "Prof. Ram Meghe Institute of Technology & Research",
    description:
      "Completed a Bachelor of Engineering in Electronics & Telecommunication, building a strong foundation in engineering, technology, problem-solving and digital systems.",
    meta: "CGPA 8.14",
  },

  {
    number: "02",
    year: "INTERNSHIP",
    type: "AI & MACHINE LEARNING",
    title: "AI & Machine Learning Intern",
    organization: "Yhills Edutech Pvt. Ltd.",
    description:
      "Gained practical exposure to artificial intelligence and machine learning through hands-on learning, technical exploration and real-world problem-solving.",
    meta: "YHILLS",
  },

  {
    number: "03",
    year: "INTERNSHIP",
    type: "BUSINESS DEVELOPMENT",
    title: "Business Development Specialist",
    organization: "Younity.in",
    description:
      "Developed professional experience in business development, communication, client interaction and strategic problem-solving while working in a collaborative environment.",
    meta: "YOUNITY",
  },

  {
    number: "04",
    year: "LEADERSHIP",
    type: "EESA",
    title: "Chairman — Social Media & Public Relations",
    organization: "Electronics Engineering Student Association",
    description:
      "Served as Chairman of Social Media & Public Relations at EESA, leading communication initiatives, managing digital presence and coordinating activities for the student community.",
    meta: "EESA",
  },

  {
    number: "05",
    year: "ACHIEVEMENT",
    type: "SMART INDIA HACKATHON",
    title: "Smart India Hackathon",
    organization: "Participant",
    description:
      "Participated in Smart India Hackathon, collaborating with a team to explore technology-driven solutions for real-world problems through innovation and problem-solving.",
    meta: "SIH",
  },

  {
    number: "06",
    year: "ACHIEVEMENT",
    type: "IEI",
    title: "National Level Quiz Competition",
    organization: "Coordinator — IEI, Amravati",
    description:
      "Coordinated a national-level quiz competition under IEI Amravati, managing event activities and contributing to the successful execution of the technical competition.",
    meta: "IEI",
  },
];

/* =========================================================
   TECHNOLOGY LOGOS
========================================================= */

function TechLogo({ type }) {
  if (type === "react") {
    return (
      <svg viewBox="0 0 100 100" className="tech-logo">
        <circle cx="50" cy="50" r="8" fill="currentColor" />

        <ellipse
          cx="50"
          cy="50"
          rx="42"
          ry="17"
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
        />

        <ellipse
          cx="50"
          cy="50"
          rx="42"
          ry="17"
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          transform="rotate(60 50 50)"
        />

        <ellipse
          cx="50"
          cy="50"
          rx="42"
          ry="17"
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          transform="rotate(120 50 50)"
        />
      </svg>
    );
  }

  if (type === "javascript") {
    return (
      <svg viewBox="0 0 100 100" className="tech-logo">
        <rect x="7" y="7" width="86" height="86" rx="7" fill="currentColor" />

        <text
          x="50"
          y="68"
          textAnchor="middle"
          fontSize="43"
          fontWeight="900"
          fill="#08080d"
        >
          JS
        </text>
      </svg>
    );
  }

  if (type === "html") {
    return (
      <svg viewBox="0 0 100 100" className="tech-logo">
        <path d="M10 8h80l-7 74-33 11-33-11z" fill="currentColor" />

        <path
          d="M28 25h44l-2 10H39l1 7h28l-3 28-15 5-15-5-2-14h11l1 6 5 2 5-2 1-9H30z"
          fill="#08080d"
        />
      </svg>
    );
  }

  if (type === "node") {
    return (
      <svg viewBox="0 0 100 100" className="tech-logo">
        <polygon
          points="50,6 90,28 90,72 50,94 10,72 10,28"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
        />

        <text
          x="50"
          y="61"
          textAnchor="middle"
          fontSize="25"
          fontWeight="900"
          fill="currentColor"
        >
          JS
        </text>
      </svg>
    );
  }

  if (type === "mongo") {
    return (
      <svg viewBox="0 0 100 100" className="tech-logo">
        <path
          d="M50 7C47 23 35 34 35 53c0 21 10 34 15 40 5-6 15-19 15-40C65 34 53 23 50 7Z"
          fill="currentColor"
        />

        <path d="M50 10v78" stroke="#05050a" strokeWidth="4" opacity=".35" />
      </svg>
    );
  }

  if (type === "python") {
    return (
      <svg viewBox="0 0 100 100" className="tech-logo">
        <path
          d="M50 8c-20 0-18 9-18 9v14h18v4H25c-17 0-16 25-16 25s-2 25 16 25h10V70H25s-7 0-7-8 7-8 7-8h28c14 0 14-13 14-13V22S67 8 50 8Z"
          fill="currentColor"
        />

        <path
          d="M50 92c20 0 18-9 18-9V69H50v-4h25c17 0 16-25 16-25s2-25-16-25H65v15h10s7 0 7 8-7 8-7 8H47c-14 0-14 13-14 13v19s0 14 17 14Z"
          fill="currentColor"
          opacity=".62"
        />

        <circle cx="42" cy="20" r="3" fill="#05050a" />

        <circle cx="58" cy="80" r="3" fill="#05050a" />
      </svg>
    );
  }

  if (type === "git") {
    return (
      <svg viewBox="0 0 100 100" className="tech-logo">
        <path
          d="M83 43 57 17a10 10 0 0 0-14 0L29 31l12 12 9-9 7 7-8 8v18a9 9 0 1 0 9 0V53l8-8 11 11a10 10 0 0 0 14-13Z"
          fill="currentColor"
        />

        <circle cx="53" cy="67" r="5" fill="#05050a" />
      </svg>
    );
  }

  if (type === "express") {
    return <div className="express-mark">EX</div>;
  }

  return null;
}

/* =========================================================
   BACKGROUND PARTICLES
========================================================= */

function ParticleBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    let width = 0;
    let height = 0;
    let animationId;

    const mouse = {
      x: -1000,
      y: -1000,
    };

    let particles = [];

    function createParticles() {
      const amount = window.innerWidth < 700 ? 70 : 170;

      particles = [];

      for (let i = 0; i < amount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,

          vx: (Math.random() - 0.5) * 0.25,

          vy: (Math.random() - 0.5) * 0.25,

          radius: Math.random() * 1.4 + 0.25,

          opacity: Math.random() * 0.55 + 0.15,

          phase: Math.random() * Math.PI * 2,
        });
      }
    }

    function resize() {
      width = canvas.width = window.innerWidth;

      height = canvas.height = window.innerHeight;

      createParticles();
    }

    function moveMouse(event) {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    }

    function draw(time) {
      ctx.clearRect(0, 0, width, height);

      /* stars */

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        const dx = mouse.x - p.x;

        const dy = mouse.y - p.y;

        const distance = Math.sqrt(dx * dx + dy * dy);

        /* cursor repulsion */

        if (distance < 180) {
          const force = (180 - distance) / 180;

          p.x -= dx * force * 0.0025;

          p.y -= dy * force * 0.0025;
        }

        if (p.x < -5) p.x = width + 5;

        if (p.x > width + 5) p.x = -5;

        if (p.y < -5) p.y = height + 5;

        if (p.y > height + 5) p.y = -5;

        const twinkle = p.opacity + Math.sin(time * 0.001 + p.phase) * 0.12;

        ctx.beginPath();

        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);

        ctx.fillStyle = `rgba(205,195,255,${twinkle})`;

        ctx.fill();
      });

      /* constellation lines */

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;

          const dy = particles[i].y - particles[j].y;

          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 105) {
            const opacity = (1 - distance / 105) * 0.13;

            ctx.beginPath();

            ctx.moveTo(particles[i].x, particles[i].y);

            ctx.lineTo(particles[j].x, particles[j].y);

            ctx.strokeStyle = `rgba(125,105,220,${opacity})`;

            ctx.lineWidth = 0.5;

            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(draw);
    }

    resize();

    window.addEventListener("resize", resize);

    window.addEventListener("mousemove", moveMouse);

    animationId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animationId);

      window.removeEventListener("resize", resize);

      window.removeEventListener("mousemove", moveMouse);
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-background" />;
}

/* =========================================================
   ORBIT SKILL
========================================================= */

function OrbitSkill({ skill, index }) {
  const radius = 255;

  const radians = (skill.angle * Math.PI) / 180;

  const x = Math.cos(radians) * radius;

  const y = Math.sin(radians) * radius;

  return (
    <div
      className={`orbit-skill orbit-skill-${index}`}
      style={{
        "--x": `${x}px`,
        "--y": `${y}px`,
      }}
    >
      <div className={`skill-icon skill-${skill.type}`}>
        <TechLogo type={skill.type} />
      </div>

      <div className="skill-card">
        <strong>{skill.name}</strong>

        <span>{skill.tag}</span>
      </div>
    </div>
  );
}

/* =========================================================
   STAT ICON
========================================================= */

function StatIcon({ type }) {
  if (type === "folder") {
    return (
      <svg viewBox="0 0 24 24">
        <path
          d="M3 6h7l2 3h9v9H3z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    );
  }

  if (type === "calendar") {
    return (
      <svg viewBox="0 0 24 24">
        <rect
          x="3"
          y="5"
          width="18"
          height="16"
          rx="2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />

        <path
          d="M7 3v4M17 3v4M3 10h18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    );
  }

  if (type === "layers") {
    return (
      <svg viewBox="0 0 24 24">
        <path
          d="m12 3 9 5-9 5-9-5z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />

        <path
          d="m4 12 8 4 8-4M4 16l8 5 8-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24">
      <path
        d="M9 18h6M10 21h4M12 3a7 7 0 0 0-4 12c1 1 1 2 1 3h6c0-1 0-2 1-3a7 7 0 0 0-4-12Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

/* =========================================================
   TECHNICAL SKILL CARD
========================================================= */

function TechnicalSkillCard({ skill, index }) {
  const [active, setActive] = useState(false);

  return (
    <article
      className={`technical-card ${active ? "technical-card-active" : ""}`}
      onMouseEnter={() => {
        setActive(true);
      }}
      onMouseLeave={() => {
        setActive(false);
      }}
    >
      <div className="technical-card-top">
        <span className="technical-number">{skill.number}</span>

        <span className="technical-role">{skill.role}</span>
      </div>

      <div className="technical-main">
        <div className={`technical-logo logo-${skill.type}`}>
          <TechLogo type={skill.type} />
        </div>

        <div className="technical-name">
          <h3>{skill.name}</h3>

          <span>{skill.level}</span>
        </div>
      </div>

      <p className="technical-description">{skill.description}</p>

      <div className="technical-progress">
        <div className="progress-label">
          <span>PROFICIENCY</span>

          <strong>{skill.percentage}%</strong>
        </div>

        <div className="progress-track">
          <i
            style={{
              width: `${skill.percentage}%`,
            }}
          />
        </div>
      </div>

      <div className="technical-index">0{index + 1} / 08</div>

      <div className="technical-corner corner-one" />
      <div className="technical-corner corner-two" />
      <div className="technical-corner corner-three" />
      <div className="technical-corner corner-four" />
    </article>
  );
}

/* =========================================================
   PROJECT CARD
========================================================= */

function ProjectCard({ project }) {
  const [rotation, setRotation] = useState({
    x: 0,
    y: 0,
  });

  const [projectHovered, setProjectHovered] = useState(false);

  function handleMouseMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();

    const x = event.clientX - rect.left;

    const y = event.clientY - rect.top;

    const rotateY = (x / rect.width - 0.5) * 8;

    const rotateX = (y / rect.height - 0.5) * -8;

    setRotation({
      x: rotateX,
      y: rotateY,
    });
  }

  function handleMouseLeave() {
    setProjectHovered(false);

    setRotation({
      x: 0,
      y: 0,
    });
  }

  return (
    <article
      className={`project-card project-${project.type}`}
      onMouseEnter={() => setProjectHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `
          perspective(1200px)
          rotateX(${rotation.x}deg)
          rotateY(${rotation.y}deg)
        `,
      }}
    >
      {/* PROJECT NUMBER */}

      <div className="project-number">{project.number}</div>

      {/* =================================================
          VISUAL SIDE
      ================================================= */}

      <div className="project-visual">
        <div className="project-grid" />

        <div className="visual-orbit visual-orbit-one" />
        <div className="visual-orbit visual-orbit-two" />

        {/* REAL PROJECT IMAGE */}

        <div className="project-image-wrapper">
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} preview`}
              className="project-image"
            />
          ) : (
            <div className="project-image-placeholder">
              <span>PREVIEW</span>

              <strong>COMING SOON</strong>
            </div>
          )}
        </div>

        <div className="project-visual-label">PROJECT / {project.number}</div>

        <div className="project-scan" />
      </div>

      {/* =================================================
          INFORMATION SIDE
      ================================================= */}

      <div className="project-information">
        <div className="project-category">
          <span>{project.category}</span>

          <span>0{project.number}</span>
        </div>

        <h3>{project.title}</h3>

        <p>{project.description}</p>

        {/* TECHNOLOGIES */}

        <div className="project-technologies">
          {project.tech.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>

        {/* =================================================
            PROJECT LINKS
        ================================================= */}

        <div className="project-links">
          {project.live ? (
            <a href={project.live} target="_blank" rel="noreferrer">
              VIEW PROJECT
              <span>↗</span>
            </a>
          ) : (
            <span className="project-link-disabled">COMING SOON</span>
          )}

          {project.github ? (
            <a href={project.github} target="_blank" rel="noreferrer">
              GITHUB
              <span>↗</span>
            </a>
          ) : (
            <span className="project-link-disabled">
              GITHUB
              <span>—</span>
            </span>
          )}
        </div>
      </div>

      {/* HOVER LIGHT */}

      <div
        className={`project-hover-light ${projectHovered ? "active" : ""}`}
      />
    </article>
  );
}

/* =========================================================
   EXPERIENCE & JOURNEY
========================================================= */

function JourneySection() {
  return (
    <section className="journey-section" id="journey">
      {/* HEADER */}

      <div className="journey-header">
        <div className="journey-eyebrow">
          <span>04</span>

          <i />

          <strong>EXPERIENCE & JOURNEY</strong>
        </div>

        <div className="journey-heading">
          <h2>
            THE
            <br />
            <span>JOURNEY.</span>
          </h2>

          <div className="journey-intro">
            <span>BEYOND THE CODE</span>

            <p>
              Education, experience, leadership and opportunities that shaped my
              technical journey.
            </p>
          </div>
        </div>
      </div>

      {/* TIMELINE */}

      <div className="journey-timeline">
        <div className="journey-line">
          <i />
        </div>

        {journeyItems.map((item, index) => (
          <article
            className={`journey-item ${
              index % 2 === 0 ? "journey-left" : "journey-right"
            }`}
            key={item.number}
          >
            <div className="journey-marker">
              <span>{item.number}</span>
            </div>

            <div className="journey-card">
              <div className="journey-card-top">
                <span>{item.year}</span>

                <strong>{item.type}</strong>
              </div>

              <h3>{item.title}</h3>

              <h4>{item.organization}</h4>

              <p>{item.description}</p>

              <div className="journey-card-bottom">
                <span>{item.meta}</span>

                <i />
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* ACHIEVEMENT STRIP */}

      <div className="journey-achievements">
        <div>
          <span>01</span>
          <strong>LEADERSHIP</strong>
        </div>

        <div>
          <span>02</span>
          <strong>INTERNSHIPS</strong>
        </div>

        <div>
          <span>03</span>
          <strong>HACKATHON</strong>
        </div>

        <div>
          <span>04</span>
          <strong>ENGINEERING</strong>
        </div>
      </div>
    </section>
  );
}
/* =========================================================
   CONTACT SECTION
========================================================= */

function ContactSection() {
  return (
    <section className="contact-section" id="contact">
      {/* =====================================================
          BACKGROUND ORBITS
      ===================================================== */}

      <div className="contact-orbit contact-orbit-one" />
      <div className="contact-orbit contact-orbit-two" />
      <div className="contact-orbit contact-orbit-three" />

      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="contact-header">
        <div className="contact-eyebrow">
          <span>05</span>

          <i />

          <strong>LET&apos;S CONNECT</strong>
        </div>
      </div>

      {/* =====================================================
          MAIN CONTACT AREA
      ===================================================== */}

      <div className="contact-main">
        {/* LEFT SIDE */}

        <div className="contact-title">
          <span>HAVE AN IDEA?</span>

          <h2>
            LET&apos;S
            <br />
            MAKE
            <br />
            <em>SOMETHING.</em>
          </h2>
        </div>

        {/* RIGHT SIDE */}

        <div className="contact-side">
          <div className="contact-side-label">OPEN TO</div>

          <p>
            Projects, internships, collaborations and opportunities where I can
            build something meaningful.
          </p>

          {/* EMAIL */}

          <a href="#contact-form" className="contact-email">
            <div>
              <span>EMAIL</span>

              <strong>parthzadey35@gmail.com</strong>
            </div>

            <b>↗</b>
          </a>

          {/* CTA */}

          <a href="#contact-form" className="contact-cta">
            <span>START A CONVERSATION</span>

            <strong>↗</strong>
          </a>
        </div>
      </div>

      {/* =====================================================
          CONTACT FORM
      ===================================================== */}

      <div className="contact-form" id="contact-form">
        {/* FORM HEADER */}

        <div className="contact-form-header">
          <span>START A CONVERSATION</span>

          <strong>DROP ME A MESSAGE</strong>
        </div>

        {/* ===================================================
            FORMSUBMIT
        =================================================== */}

        <form
          action="https://formsubmit.co/parthzadey35@gmail.com"
          method="POST"
        >
          {/* EMAIL SUBJECT */}

          <input
            type="hidden"
            name="_subject"
            value="New Portfolio Contact Message"
          />

          {/* DISABLE CAPTCHA */}

          <input type="hidden" name="_captcha" value="false" />

          {/* EMAIL TEMPLATE */}

          <input type="hidden" name="_template" value="table" />

          {/* =================================================
              NAME + EMAIL
          ================================================= */}

          <div className="form-row">
            {/* NAME */}

            <div className="form-field">
              <label htmlFor="contact-name">YOUR NAME</label>

              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Enter your name"
                autoComplete="name"
                required
              />
            </div>

            {/* EMAIL */}

            <div className="form-field">
              <label htmlFor="contact-email">YOUR EMAIL</label>

              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="Enter your email"
                autoComplete="email"
                required
              />
            </div>
          </div>

          {/* =================================================
              MESSAGE
          ================================================= */}

          <div className="form-field">
            <label htmlFor="contact-message">MESSAGE</label>

            <textarea
              id="contact-message"
              name="message"
              rows="5"
              placeholder="Tell me about your idea..."
              required
            />
          </div>

          {/* =================================================
              SUBMIT BUTTON
          ================================================= */}

          <button type="submit" className="form-submit">
            <span>SEND MESSAGE</span>

            <strong>↗</strong>
          </button>
        </form>
      </div>

      {/* =====================================================
          DIVIDER
      ===================================================== */}

      <div className="contact-divider" />

      {/* =====================================================
          CONTACT INFORMATION
      ===================================================== */}

      <div className="contact-info">
        {/* SOCIAL */}

        <div className="contact-info-block">
          <span>01 / SOCIAL</span>

          <div className="contact-socials">
            <a
              href="https://github.com/Parth-Zadey"
              target="_blank"
              rel="noreferrer"
            >
              <span>GITHUB</span>

              <b>↗</b>
            </a>

            <a
              href="https://www.linkedin.com/in/parth-zadey-238306290/"
              target="_blank"
              rel="noreferrer"
            >
              <span>LINKEDIN</span>

              <b>↗</b>
            </a>
          </div>
        </div>

        {/* STATUS */}

        <div className="contact-info-block">
          <span>02 / STATUS</span>

          <div className="contact-status">
            <i />

            <strong>AVAILABLE FOR WORK</strong>
          </div>
        </div>

        {/* LOCATION */}

        <div className="contact-info-block contact-location">
          <span>03 / LOCATION</span>

          <strong>INDIA / 2026</strong>
        </div>
      </div>

      {/* =====================================================
          FOOTER
      ===================================================== */}

      <div className="contact-footer">
        <span>PARTH ZADEY</span>

        <div className="contact-footer-line">
          <i />
        </div>

        <span>END / 005</span>
      </div>
    </section>
  );
}

/* =========================================================
   APP
========================================================= */

export default function App() {
  const [mouse, setMouse] = useState({
    x: 0,
    y: 0,
  });

  const [cursor, setCursor] = useState({
    x: -100,
    y: -100,
  });

  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    function handleMouseMove(event) {
      setMouse({
        x: event.clientX / window.innerWidth - 0.5,

        y: event.clientY / window.innerHeight - 0.5,
      });

      setCursor({
        x: event.clientX,
        y: event.clientY,
      });
    }

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="portfolio">
      <ParticleBackground />

      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <div className="grid-background" />

      {/* cursor */}

      <div
        className={`custom-cursor ${hovered ? "cursor-active" : ""}`}
        style={{
          left: cursor.x,
          top: cursor.y,
        }}
      >
        {hovered && "VIEW"}
      </div>

      {/* =================================================
          NAVBAR
      ================================================= */}

      <header className="navbar">
        <a
          href="#home"
          className="brand"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          PZ
          <span>.</span>
        </a>

        <nav className="main-nav">
          <a href="#about">ABOUT</a>

          <a href="#technical">SKILLS</a>

          <a href="#projects">PROJECTS</a>

          <a href="#journey">JOURNEY</a>

          <a href="#contact">CONTACT</a>
        </nav>

        <div className="availability">
          <span className="availability-light" />
          AVAILABLE FOR WORK
        </div>
      </header>

      {/* =================================================
          HERO
      ================================================= */}

      <main className="hero" id="home">
        {/* LEFT */}

        <section className="hero-content" id="about">
          <div className="intro-line">
            <span>01</span>

            <i />

            <span>INTRODUCTION</span>
          </div>

          <div className="developer-label">FULL STACK DEVELOPER</div>

          <h1 className="hero-title">
            <span className="title-main">PARTH</span>

            <span className="title-second">ZADEY</span>
          </h1>

          <div className="hero-description">
            <div />

            <p>
              I build digital products where engineering, interaction and design
              come together.
            </p>
          </div>

          <div className="hero-buttons">
            <a
              href="#projects"
              className="explore-button"
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
            >
              <span>EXPLORE MY WORK</span>

              <strong>↗</strong>
            </a>

            <a href="#contact" className="contact-button">
              LET&apos;S TALK
              <span>→</span>
            </a>
          </div>

          {/* STATS */}

          <div className="stats">
            {stats.map((stat) => (
              <div className="stat-card" key={stat.label}>
                <div className="stat-icon">
                  <StatIcon type={stat.icon} />
                </div>

                <div className="stat-info">
                  <strong>{stat.value}</strong>

                  <span>{stat.label}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="tech-strip">
            <span>REACT</span>

            <i />

            <span>JAVASCRIPT</span>

            <i />

            <span>NODE.JS</span>

            <i />

            <span>PYTHON</span>

            <i />

            <span>MONGODB</span>
          </div>
        </section>

        {/* =================================================
            RIGHT VISUAL
        ================================================= */}

        <section className="hero-visual" id="skills">
          <div className="visual-top-meta">
            <span>IDENTITY / 001</span>

            <span>INDIA / 2026</span>
          </div>

          <div
            className="system"
            style={{
              transform: `
                translate(
                  ${mouse.x * 22}px,
                  ${mouse.y * 18}px
                )
              `,
            }}
          >
            {/* outer aura */}

            <div className="aura" />

            {/* orbit rings */}

            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />
            <div className="orbit orbit-c" />
            <div className="orbit orbit-d" />

            {/* moving orbital dots */}

            <div className="orbit-particle particle-a">
              <span />
            </div>

            <div className="orbit-particle particle-b">
              <span />
            </div>

            <div className="orbit-particle particle-c">
              <span />
            </div>

            <div className="orbit-particle particle-d">
              <span />
            </div>

            {/* photo */}

            <div
              className="portrait"
              style={{
                transform: `
                  perspective(1000px)
                  rotateX(${mouse.y * -9}deg)
                  rotateY(${mouse.x * 13}deg)
                `,
              }}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
            >
              <div className="portrait-ring" />

              <div className="portrait-image">
                <img src={profile} alt="Parth Zadey" />
              </div>

              <div className="portrait-glass" />
            </div>

            {/* skills */}

            {skills.map((skill, index) => (
              <OrbitSkill key={skill.name} skill={skill} index={index} />
            ))}

            {/* visual information */}

            <div className="visual-data data-left">
              <span>LAT</span>
              <strong>19.0760° N</strong>
            </div>

            <div className="visual-data data-right">
              <span>LONG</span>
              <strong>72.8777° E</strong>
            </div>

            <div className="interactive-label">
              <span className="interactive-dot" />

              <div>
                <strong>INTERACTIVE</strong>

                <span>DIGITAL IDENTITY</span>
              </div>
            </div>

            <div className="system-id">SYSTEM / 001</div>

            {/* little crosses */}

            <span className="cross cross-one">+</span>

            <span className="cross cross-two">+</span>

            <span className="cross cross-three">+</span>

            <span className="cross cross-four">+</span>
          </div>
        </section>
      </main>

      {/* =================================================
          SECTION 02 — SELECTED WORK
      ================================================= */}

      <section className="projects-section" id="projects">
        {/* SECTION HEADER */}

        <div className="projects-header">
          <div className="projects-eyebrow">
            <span>02</span>

            <i />

            <strong>SELECTED WORK</strong>
          </div>

          <div className="projects-heading">
            <h2>
              THINGS I'VE
              <br />
              <span>BUILT.</span>
            </h2>

            <div className="projects-introduction">
              <span>03 PROJECTS</span>

              <p>
                A collection of applications built through experimentation,
                problem solving and continuous learning.
              </p>
            </div>
          </div>
        </div>

        {/* PROJECTS */}

        <div className="projects-container">
          {projects.map((project) => (
            <ProjectCard key={project.number} project={project} />
          ))}
        </div>

        {/* SECTION FOOTER */}

        <div className="projects-footer">
          <span>MORE WORK COMING SOON</span>

          <div className="projects-footer-line">
            <i />
          </div>
        </div>
      </section>

      {/* =================================================
    SECTION 03 — TECHNICAL ARSENAL
================================================= */}

      <section className="technical-section" id="technical">
        <div className="technical-header">
          <div className="technical-eyebrow">
            <span>03</span>

            <i />

            <strong>TECHNICAL ARSENAL</strong>
          </div>

          <div className="technical-heading">
            <h2>
              I BUILD
              <br />
              <span>WITH.</span>
            </h2>

            <div className="technical-intro">
              <span>08 TECHNOLOGIES</span>

              <p>
                Tools and technologies I use to turn ideas into functional
                digital experiences.
              </p>
            </div>
          </div>
        </div>

        <div className="technical-system">
          <div className="technical-system-line" />

          <div className="technical-grid">
            {technicalSkills.map((skill, index) => (
              <TechnicalSkillCard
                key={skill.name}
                skill={skill}
                index={index}
              />
            ))}
          </div>
        </div>

        <div className="technical-footer">
          <div>
            <span>STACK / 001</span>
            <strong>FULL STACK</strong>
          </div>

          <div>
            <span>STATUS</span>
            <strong>ALWAYS LEARNING</strong>
          </div>

          <div className="technical-footer-line">
            <i />
          </div>
        </div>
      </section>

      {/* =================================================
    SECTION 04 — EXPERIENCE & JOURNEY
================================================= */}

      <JourneySection />

      {/* =================================================
    SECTION 05 — CONTACT
================================================= */}

      <ContactSection />

      {/* =================================================
    BOTTOM
================================================= */}

      <div className="bottom-horizon">
        <div className="horizon-glow" />

        <div className="horizon-line" />
      </div>

      <div className="scroll-indicator">
        <span>SCROLL TO EXPLORE</span>

        <div>
          <span />
        </div>
      </div>

      <div className="year-label">001 / 2026</div>
    </div>
  );
}
