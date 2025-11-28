import React from 'react'
import CyberCertificate from"../assets/certificate.png.jpg"

function Project() {
  const viewCyberCertificate = () => {
    window.open(CyberCertificate, "_blank");
  };
  return (
    <div>
      <section id="projects" className="projects-section">
        <div className="container">
          <h1 className="fw-bold text-white mb-4 text-center">Projects</h1>

        <div className="project-box mb-4">
          
          
            <h4 className="fw-bold text-dark mb-4 text-center">Cyber Bullying Detection</h4>
            <p className="text-dark-50">Cybersecurity based project using Python + Android to detect and prevent online bullying.</p>
            <button onClick={viewCyberCertificate} className="view-btn">View Certification</button>
          </div>
          {/* react project */}

        </div>
        <style>
          {
            `
            projects-section{
            height:300px;
            width:400px;
            background: #101010;
            padding: 90px 0;
            }
            project-box{
            background:rgba(255,255,255,0.05);
            padding:25px;
            height:300px;
            width:400px;
            border-radius:8px;
            transition:0.3s ease;

            }
            .project-box:hover{
            transform:translateY(-5px);
            box-shadow:0 8px 25px rgba(0,0,0,0.4)
            }
            .view-btn{
            padding:7px 18px;
            border:1px solid #d6afd;
            border-radius:6px;
            background:transpatent;
            color:#0d6efd;
            font-size:14px;
            font-weight:500;
            transition:0.3s;
            }
            .view-btn:hover {
          background: #0d6efd;
          color: white;
            `
          }
        </style>
      </section>

    </div>
  )
}

export default Project
