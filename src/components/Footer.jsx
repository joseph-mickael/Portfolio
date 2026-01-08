function Footer() {
  return (
    <footer className="bg-dark text-white py-4">
      <div className="container">
        <div className="row">
          <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
            <p className="mb-0">&copy; 2026 Joseph Mickael A. All rights reserved.</p>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <div className="d-flex gap-3 justify-content-center justify-content-md-end">
              <a href="https://github.com/joseph-mickael" className="text-white text-decoration-none hover-link">
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/joseph-mickael-a-2824a9356" className="text-white text-decoration-none hover-link">
                LinkedIn
              </a>
              <a href="mailto:mickaelraj2006@gmail.com" className="text-white text-decoration-none hover-link">
                Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
