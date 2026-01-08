function Projects() {
  const projects = [
    {
      title: 'Mobile Store Design',
      description: 'Developed a mobile store interface emphasizing clean design, responsiveness, and user-friendly navigation. Features intuitive product browsing and seamless shopping experience.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
      image: 'https://images.pexels.com/photos/3962286/pexels-photo-3962286.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    
  ];

  return (
    <section id="projects" className="py-5 bg-light">
      <div className="container">
        <h2 className="display-5 fw-bold text-center mb-5">My Projects</h2>
        <div className="row g-4">
          {projects.map((project, index) => (
            <div key={index} className="col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm border-0 hover-lift">
                <img
                  src={project.image}
                  className="card-img-top"
                  alt={project.title}
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fw-bold">{project.title}</h5>
                  <p className="card-text text-muted flex-grow-1">{project.description}</p>
                  <div className="mb-3">
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="badge bg-secondary me-2 mb-2">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="d-flex gap-2">
                    <a href="https://mobilechest.netlify.app/" className="btn btn-primary btn-sm flex-fill">View Demo</a>
                    <a href="https://github.com/joseph-mickael/MobileStore" className="btn btn-outline-secondary btn-sm flex-fill">Source Code</a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
