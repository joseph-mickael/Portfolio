function About() {
  return (
    <section id="about" className="py-5 bg-light">
      <div className="container">
        <div className="row">
          <div className="col-lg-8 mx-auto">
            <h2 className="display-5 fw-bold text-center mb-4">About Me</h2>
            <div className="card shadow-sm border-0">
              <div className="card-body p-5">
                <div className="mb-4">
                  <h5 className="fw-bold text-primary mb-3">Career Objective</h5>
                  <p className="lead">
                    Motivated and detail-oriented Machine Learning student with strong foundations in web development
                    and programming. Experienced in developing responsive applications using HTML, CSS, and JavaScript,
                    and passionate about leveraging AI and ML technologies to solve real-world challenges. Eager to
                    contribute technical expertise and creativity to innovative projects while continuously expanding
                    knowledge and skills.
                  </p>
                </div>
                <hr />
                <div className="mt-4">
                  <h5 className="fw-bold text-primary mb-3">Education</h5>
                  <div className="mb-3">
                    <p className="mb-1 fw-semibold">B.Tech – CSE (Artificial Intelligence and Machine Learning)</p>
                    <p className="text-muted mb-2">SRM Institute of Science and Technology, Kattankulathur</p>
                  </div>
                  <div className="mb-3">
                    <p className="mb-1 fw-semibold">Class XII – Bio Math</p>
                    <p className="text-muted mb-2">Infant Jesus Matric Hr. Sec. School</p>
                  </div>
                  <div>
                    <p className="mb-1 fw-semibold">Class X</p>
                    <p className="text-muted">Infant Jesus Matric Hr. Sec. School</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
