import { useEffect } from "react";

function About() {
  useEffect(() => {
    const items = document.querySelectorAll(".fade-in");
    items.forEach((item, i) => {
      setTimeout(() => item.classList.add("visible"), i * 200);
    });
  }, []);

  return (
    <section id="about" className="py-5">
      <div className="about-container fade-in text-center text-light mx-auto px-4 py-5">
        
        <h1 className="fw-bold mb-4 heading">About Me</h1>

        <p className="fs-5 text-light mb-4">
          Hi! I'm a <strong>MERN Stack Developer</strong> who loves building responsive,
          interactive and user-friendly web applications. I enjoy clean UI, efficient code,
          and learning new technologies every day.
        </p>

        <p className="fs-5 text-light">
          My goal is to grow as a developer and contribute to impactful digital solutions.
          I'm excited to explore innovative opportunities in the tech world!
        </p>

      </div>

      <style>{`
        .about-container {
          max-width: 900px;
          backdrop-filter: blur(12px);
          background: rgba(36, 34, 34, 0.93);
          border-radius: 14px;
          border-left: 6px solid rgba(0, 0, 0, 0.6);
          transition: 0.3s ease-in-out;
          border: 1px solid rgba(255,255,255,0.2);
          box-shadow: 0 0 25px rgba(0,0,0,0.6);
        }

        .heading {
          transition: transform 0.3s ease;
        }

        .heading:hover {
          transform: scale(1.07);
        }

        /* Fade animation */
        .fade-in {
          opacity: 0;
          transform: translateY(25px);
          transition: 0.7s ease-in-out;
        }
        .fade-in.visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>

    </section>
  );
}

export default About;