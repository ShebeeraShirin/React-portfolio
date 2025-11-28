import profile from "../assets/hero.png.jpg";

function Hero() {
  return (
    <div className="bg-dark text-white py-5">
      <div className="container">
        <div className="row align-items-center">

          

          <div className="col-md-4 text-center">
            <img 
              src={profile}
              alt="Profile"
              className="rounded-circle img-fluid mb-3"
              style={{ width: "220px", height: "220px", objectFit: "cover" }}
            />
          </div>

          

          <div className="col-md-8 text-center text-md-start">
            <h1 className="display-4 fw-bold">Hi, I'm Shebeera </h1>
            <p className="lead">BCA Graduate | MERN Stack Learner</p>
             {/* <button className="btn btn-primary btn-lg mt-3">Download CV</button>  */}
          </div>

        </div>
      </div>
    </div>
  );
}

export default Hero;