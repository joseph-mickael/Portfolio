import { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-5">
      <div className="container">
        <h2 className="display-5 fw-bold text-center mb-5">Get In Touch</h2>
        <div className="row">
          <div className="col-lg-8 mx-auto">
            <div className="card shadow-sm border-0">
              <div className="card-body p-5">
                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label htmlFor="name" className="form-label fw-semibold">Name</label>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your name"
                    />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="email" className="form-label fw-semibold">Email</label>
                    <input
                      type="email"
                      className="form-control form-control-lg"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="message" className="form-label fw-semibold">Message</label>
                    <textarea
                      className="form-control form-control-lg"
                      id="message"
                      name="message"
                      rows="5"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Your message..."
                    ></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary btn-lg w-100">
                    Send Message
                  </button>
                </form>
                <div className="mt-5 pt-4 border-top">
                  <div className="row text-center">
                    <div className="col-md-4 mb-3">
                      <div className="mb-2">📧</div>
                      <h6 className="fw-semibold">Email</h6>
                      <p className="text-muted">mickaelraj2006@gmail.com</p>
                    </div>
                    <div className="col-md-4 mb-3">
                      <div className="mb-2">📱</div>
                      <h6 className="fw-semibold">Phone</h6>
                      <p className="text-muted">+91 8438434532</p>
                    </div>
                    <div className="col-md-4 mb-3">
                      <div className="mb-2">📍</div>
                      <h6 className="fw-semibold">Location</h6>
                      <p className="text-muted">Chennai, Tamil Nadu</p>
                    </div>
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

export default Contact;
