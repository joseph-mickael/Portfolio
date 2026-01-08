function Hero() {
  return (
    <section id="home" className="hero-section bg-dark text-white d-flex align-items-center" style={{ minHeight: '100vh', paddingTop: '56px' }}>
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 text-center text-lg-start">
            <h1 className="display-3 fw-bold mb-3">Joseph Mickael A</h1>
            <h2 className="h3 mb-4 text-info">ML Engineer & Web Developer</h2>
            <p className="lead mb-4">
              Motivated Machine Learning student with strong foundations in web development.
              Passionate about leveraging AI and ML technologies to solve real-world challenges.
              Experienced in building responsive applications and innovative projects.
            </p>
            <div className="d-flex gap-3 justify-content-center justify-content-lg-start">
              <a href="#contact" className="btn btn-primary btn-lg">Get In Touch</a>
              <a href="#projects" className="btn btn-outline-light btn-lg">View My Work</a>
            </div>
          </div>
          <div className="col-lg-6 text-center mt-5 mt-lg-0">
            <div className="bg-secondary rounded-circle mx-auto" style={{ width: '300px', height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span className="display-1">👨‍💻</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
