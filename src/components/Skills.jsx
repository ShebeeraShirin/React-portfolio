function Skills() {
  const skillData = [
    { name: "HTML"},
    { name: "CSS" },
    { name: "JavaScript"},
    { name: "React"},
    { name: "Bootstrap" },
    { name: "Git & GitHub" },
  ];

  return (
    <div id="skills" className="py-5">
      <div className="container">
        <h2 className="fw-bold text-center mb-5 text">Skills</h2>

        <div className="row g-4 justify-content-center">
          {skillData.map((skill, index) => (
            <div className="col-6 col-md-3 col-lg-2" key={index}>
              <div className="skill-card d-flex flex-column align-items-center p-3 bg-white shadow-sm rounded-3">
                <i className={`${skill.icon} skill-icon mb-2`}></i>
                <span className="fw-semibold">{skill.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      
      <style>{`
        .skill-card {
          transition: 0.3s ease;
          background: #ffffff;
          border-left: 6px solid rgba(0, 0, 0, 0.6);
          transition: 0.3s ease-in-out;
        }
        .skill-card:hover {
          transform: translateY(-10px);
          box-shadow: 5px 10px 25px rgba(0, 0, 0, 0.54);
        }
        .skill-icon {
          font-size: 2rem;
        }
          .text{
          transition: transform  0.3s ease;
          
          }
          .text:hover{
          transform: scale(1.05);
          
          }
      `}</style>
    </div>
  );
}

export default Skills;