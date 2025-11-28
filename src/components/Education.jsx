import gradPhoto from "../assets/education.png.jpg"; 

function Education() {
  return (
    <div id="education" className="education-section py-5">
      <div className="container">
        <h1 className="fw-bold text-white mb-5 text-center text">Education</h1>

        {/* BCA Section */}
        <div className="row align-items-center mb-5">
          <div className="col-md-6">
            <div className="edu-box p-4 rounded shadow-lg">
              <h5 className="fw-bold mb-1 text-dark">Cherpulassery College of Science & Technology</h5>
              <p className="text-muted fw-semibold mb-3">Calicut University</p>
              <p className="small text-light">
                I have completed my BCA under Calicut University from 2022 to 2025.
                During my studies, I worked on innovative web app projects which helped me
                build stronger development & problem-solving skills.
              </p>
            </div>
          </div>

          <div className="col-md-6 text-center">
            <img
              src={gradPhoto}
              alt="Graduation"
              className="grad-img shadow-lg"
            />
          </div>
        </div>

        {/* mern section */}
        <div className="row justify-content-center">
          <div className="col-md-10">
            <div className="edu-box p-4 rounded shadow-lg text-center">
              <h5 className="fw-bold mb-1">MERN Stack Internship</h5>
              <p className="text-muted fw-semibold">Luminar Technolab, Kakkanad</p>
              <p className="small text-light mb-0">2025 - Present</p>
            </div>
          </div>
        </div>

      </div>

      {/* Styles */}
      <style>{`
        .education-section {
          background: linear-gradient(to right, #202020, #3a3a3a);
        }
        
        .edu-box {
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.15);
          transition: all 0.3s ease;
        }

        .edu-box:hover {
          transform: translateY(-5px);
        }

        .grad-img {
          width: 75%;
          border-radius: 10px;
          object-fit: cover;
          transition: 0.3s ease;
        }

        .grad-img:hover {
          transform: scale(1.05);
        }
          .skill-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 8px 20px rgba(0,0,0,0.15);
        }
        .skill-icon {
          font-size: 2rem;
        }
      `}</style>
    </div>
  );
}

export default Education;