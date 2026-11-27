import { projects, skills, experiences, codingProfilesCommunity } from "../data/data";
import ExperienceCard from "../components/ExperienceCard";
import CodingProfileCard from "../components/CodingProfileCard";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section id="home" className="d-flex align-items-center">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <h1 className="display-3 fw-bold mb-3">Aravapalli Karunya</h1>
              <p className="lead">Developer, AI/ML enthusiast </p>
              <p className="tagline">
                I transform ideas into seamless digital experiences with the power of modern web technologies.
              </p>
              <a href="#projects" className="btn btn-outline-success btn-lg mt-3">
                View My Work
              </a>
            </div>
          </div>
        </div>
      </section>

      
      {/* About Section */}

<section id="about" className="py-5">
  <div className="container">
    <div className="row align-items-center">
      <div className="col-lg-7">
        <h2 className="text-success mb-4">About Me</h2>

        <p className="mb-3" style={{ color: '#ffffff', fontWeight: '300', fontSize: '1.1rem' }}>
          Hello! I'm Karunya, a final-year Information Technology student at <b>Andhra University</b>, passionate about software development, Artificial Intelligence, and building innovative technology solutions.
        </p>

        <p className="mb-3" style={{ color: '#ffffff', fontWeight: '300', fontSize: '1.1rem' }}>
          I enjoy developing full-stack web applications and exploring <b>Machine Learning, Deep Learning, NLP, and Generative AI</b> to solve real-world problems. My technical experience includes Java, Python, React, Node.js, Flask, and MongoDB.
        </p>

        <p className="mb-3" style={{ color: '#ffffff', fontWeight: '300', fontSize: '1.1rem' }}>
          I have a strong foundation in <b>Data Structures and Algorithms</b> and actively strengthen my problem-solving skills. I have hands-on experience with AI-driven applications, including Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), semantic search, and intelligent automation.
        </p>

        <p style={{ color: '#ffffff', fontWeight: '300', fontSize: '1.1rem' }}>
          I'm always eager to learn emerging technologies, take on challenging problems, and transform ideas into impactful applications. My goal is to grow as a software engineer while contributing to innovative products across software development and AI.
        </p>
      </div>

      <div className="col-lg-5 text-center">
        <img
          src="/images/portfolio.jpg"
          alt="Karunya"
          className="profile-img img-fluid"
        />
      </div>
    </div>
  </div>
</section>


      {/* Skills Section */}
      <section id="skills" className="py-5">
        <div className="container">
          <h2 className="text-success mb-5">Skills</h2>
          <div className="row g-4">
            {Object.entries(skills).map(([category, skillList]) => (
              <div className="col-lg-3 col-md-6" key={category}>
                <div className="skill-column">
                  <h5 className="skill-category">{category}</h5>
                  <ul className="skill-list">
                    {skillList.map(skill => (
                      <li className="skill-item" key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience & Achievements Section */}
      <section id="experience" className="py-5">
        <div className="container">
          <h2 className="text-success mb-5">Experience & Achievements</h2>
          <div className="experience-container">
            {experiences.map(experience => (
              <ExperienceCard key={experience.id} experience={experience} />
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-5">
        <div className="container">
          <h2 className="text-success mb-5">Projects</h2>
          <div className="row g-4">
            {projects.map(project => (
              <div className="col-lg-4 col-md-6" key={project.id}>
                <div className="card h-100">
                  <img
                    src={project.image}
                    className="card-img-top"
                    alt={project.title}
                  />
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{project.title}</h5>
                    <p className="card-text mb-4">{project.description}</p>
                    <Link
                      to={`/project/${project.id}`}
                      className="btn btn-outline-success mt-auto"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      

      {/* Coding Profiles & Community Section */}
      <section id="coding-profiles" className="py-5">
        <div className="container">
          <h2 className="text-success mb-5">Coding Profiles & Community</h2>
          <div className="profiles-wrapper">
            {codingProfilesCommunity.map(category => (
              <CodingProfileCard
                key={category.id}
                category={category.category}
                items={category.items}
              />
            ))}
          </div>
        </div>
      </section>


      {/* Contact Section */}
      <section id="contact" className="py-5 text-center">
        <div className="container">
          <h2 className="text-success mb-4">Get In Touch</h2>
          <p>
            I'm currently looking for new opportunities. Feel free to reach out!
          </p>
          <div className="social-icons mt-4">
            <a
              href="https://www.linkedin.com/in/karunya-aravapalli"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <i className="fab fa-linkedin"></i>
            </a>
            <a
              href="https://github.com/Karunya-3"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <i className="fab fa-github"></i>
            </a>
            <a
              href="mailto:karunyaaravapalli@gmail.com"
              aria-label="Email"
            >
              <i className="fas fa-envelope"></i>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
