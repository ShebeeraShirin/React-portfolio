import React from 'react'
import Certificate from "../assets/default.png"

function AddOnCourse() {
    return (
        <div>
            <section id="addon" className="addon-section d-flex align-items-center">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-7">
                            <h2 className="fw-bold mb-4 text-white text-center text">Add On Course</h2>
                            <div className="edu-box p-4 rounded shadow-lg text-center">
                                <p className="text-dark-30 fs-6 ">Completed a comprehensive add-on program coveringthe fundamentals of cybersecurity, penetration testing, and ethical hacking techniques.Gained hands-on experience with security tools, vulnerability assesssment,and basic exploitation methods.</p>
                                <p className="text-dark-90 fs-6">Learn to identify, analyse,and mitigate potential threats to secure systems and networks. This course helped me build a strong foundation in ethical practices of cybersecurity while sharpening problem-solving and analytical skills.</p>
                            </div>
                            <button className="view-link mt-3 d-inline-block" onClick={() => window.open(Certificate, "_blank")} style={{ background: "none", border: "none", cursor: "pointer" }}>
                                View Certificate
                            </button>
                        </div>
                    </div>
                </div>
                {/* CSS */}
                <style>
                    {`
                .addon-section{
                background:linear-gradient(135deg, #959090ff, #2c2c2c);
                padding:100px 0;
                min-height:70vh;
                }
                .view-link{
                color: #0d6efd;
                font-weight:500;
                transition:0.3s ease;

                }
                .view-link:hover{
                color: #69a8ff;
                transform:translateX(5px);

                }
                .edu-box {
          background: rgba(255,255,255,0.08);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.15);
          transition: all 0.3s ease;
          transform:scale(1);
          box-shadow:0 5px 20px rgba(0,0,0,0.4);
        }
          .edu-box:hover{
          transform:scale(1.05);
          box-shadow:0 10px 35px rgba(0,0,0,0.7);
          border-color:rgba(255,255,255,0.4);
          }
        .text{
          transition: transform  0.3s ease;
          
          }
          .text:hover{
          transform: scale(1.05);
          
          }
                `}
                </style>
            </section>

        </div>
    )
}

export default AddOnCourse
