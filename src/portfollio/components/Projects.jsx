import React from "react";
import "./Projects.scss";

const Projects = () => {

 const projects = [
  {
    image: "/image.png",
    title: "Job Portal",
    desc:
      "Full-stack MERN job portal with authentication, role-based access (admin/recruiter/candidate), job posting, application system, and recruiter dashboard.",
    github: "https://github.com/dhirajsingh2525/job-portal-plateform",
    demo: "https://job-portal-frontent-lta8.vercel.app/",
  },

  {
    image:
      "/image (1).png",
    title: "E-Commerce Platform",
    desc:
      "Modern e-commerce web app with cart system, product management, authentication, and responsive UI using React and Redux Toolkit.",
    github: "https://github.com/dhirajsingh2525/e-comm-frontend",
    demo: "https://e-comm-frontend-gom2.vercel.app/",
  },

  {
    image:
      "image (2).png",
    title: "AI Powered Interview Platform",
    desc:
      "AI-driven interview preparation platform built with Next.js, GenAI, and PostgreSQL for intelligent question generation and feedback.",
    github: "https://github.com/dhirajsingh2525/ai-interview-platform",
    demo: "https://ai-interview-platform-ecru-nine.vercel.app/login",
  },
];

  return (
    <section className="projects">

      {/* TITLE */}

      <div className="projects-title">

        <p className="small-title">
          MY WORK
        </p>

        <h1>
          Featured <span>Projects</span>
        </h1>

      </div>

      {/* CARDS */}

      <div className="projects-container">

        {projects.map((project, index) => (

          <div className="project-card" key={index}>

            {/* IMAGE */}

            <div className="project-image">

              <img
                src={project.image}
                alt={project.title}
              />

            </div>

            {/* CONTENT */}

            <div className="project-content">

              <h2>
                {project.title}
              </h2>

              <p>
                {project.desc}
              </p>

              {/* BUTTONS */}

              <div className="project-buttons">

                <a
                  href={project.github}
                  target="_blank"
                >
                  GitHub
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                >
                  Live Demo
                </a>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
};

export default Projects;