function Contact() {
  return (
    <section id="contact" className="py-5 contact-section text-center text-light">
      <h2 className="fw-bold mb-4">Contact Me</h2>
      <p className="mb-4 fs-5">
        Let's connect! Feel free to reach out for collaborations or internship opportunities.
      </p>

      <div className="contact-links d-flex justify-content-center gap-4">
        <a href="mailto:shebeerashirin@gmail.com" className="btn btn-outline-primary fw-bold">
          Email Me
        </a>
        <a href="https://www.linkedin.com" target="_blank" className="btn btn-outline-info fw-bold">
          LinkedIn
        </a>
        <a href="https://github.com" target="_blank" className="btn btn-outline-light fw-bold">
          GitHub
        </a>
      </div>

      <style>{`
        .contact-section {
          background: rgba(44, 43, 43, 0.9);
          backdrop-filter: blur(10px);
          border-radius: 18px;
          width: 65%;
          margin: auto;
          box-shadow: 0px 0px 30px rgba(0,0,0,0.55);
        }

        .btn:hover {
          transform: scale(1.05);
          transition: 0.3s ease-in-out;
        }
      `}</style>
    </section>
  );
}

export default Contact;