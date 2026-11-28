import { projects, skills, experiences, codingProfilesCommunity } from "../data/data";
import ExperienceCard from "../components/ExperienceCard";
import CodingProfileCard from "../components/CodingProfileCard";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      {/* Hero + About Section */}
      <section id="home" className="hero-section py-5">
        <div className="container">
          <div className="row align-items-center min-vh-80">

            {/* Left Content */}
            <div className="col-lg-7 order-2 order-lg-1">

              <p className="text-success fw-semibold mb-3">
                HELLO, I'M
              </p>

              <h1 className="display-3 fw-bold mb-3">
                Aravapalli <span className="text-success">Karunya</span>
              </h1>

              <h3 className="mb-4">
                Software Developer | AI/ML Enthusiast
              </h3>

              <p className="hero-description mb-4">
                I'm a final-year Information Technology student at
                <b> Andhra University</b>, passionate about building
                innovative software solutions and intelligent applications.

                With a strong foundation in Data Structures and Algorithms,
                I enjoy developing full-stack applications and exploring
                Artificial Intelligence, Machine Learning, NLP, and
                Generative AI to solve real-world problems.

                I love turning ideas into practical solutions and continuously
                learning technologies that create meaningful impact.
              </p>


              {/* Buttons */}
              <div className="d-flex flex-wrap gap-3">
                <a href="#projects" className="btn btn-success btn-lg">
                  View My Work
                </a>

                <a href="#contact" className="btn btn-outline-success btn-lg">
                  Contact Me
                </a>
              </div>

            </div>

            {/* Right Image */}


            <div className="col-lg-5 text-center order-1 order-lg-2 mb-5 mb-lg-0">
  <div className="profile-wrapper">
    <img
      src="/images/portfolio-nobg.png"
      alt="Karunya"
      className="profile-img"
    />
  </div>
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
