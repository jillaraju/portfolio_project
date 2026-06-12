import { useEffect, useState } from "react";
import API from "../api/api";
import hero from "../assets/hero.png";
import resume from "../assets/resume.pdf";

function Hero() {

  const [profile, setProfile] = useState({});

  useEffect(() => {

    API.get("/profile")
      .then((response) => {
        setProfile(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

  }, []);

  return (

    <section id="home" className="container py-5">

      <div className="row align-items-center">

        <div className="col-lg-6">

          <h5 className="text-info">
            👋 Hello, I'm
          </h5>

          <h1 className="display-2 fw-bold text-light">
            {profile.name}
          </h1>

          <h3 className="text-primary mb-3">
            {profile.role}
          </h3>

          <p className="lead mt-4 text-white">
            {profile.summary}
          </p>

          <div className="mt-4">

            <a
              href={resume}
              download="Raju_Jilla_Resume.pdf"
              className="btn btn-primary btn-lg me-3"
            >
              📄 Download Resume
            </a>

            <button
              className="btn btn-outline-info btn-lg"
              onClick={() =>
                document
                  .getElementById("projects")
                  .scrollIntoView({ behavior: "smooth" })
              }
            >
              🚀 View Projects
            </button>

          </div>

        </div>

        <div className="col-lg-6 text-center">

          <img
            src={hero}
            alt="Hero"
            className="img-fluid rounded-circle shadow-lg"
            style={{
              width: "420px",
              height: "420px",
              objectFit: "cover",
              border: "5px solid #0d6efd"
            }}
          />

        </div>

      </div>

    </section>

  );

}

export default Hero;