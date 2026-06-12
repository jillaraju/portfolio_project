import { useEffect, useState } from "react";
import API from "../api/api";

function Projects() {

  const [projects, setProjects] = useState([]);

  useEffect(() => {

    API.get("/projects")
      .then((response) => {
        setProjects(response.data);
      });

  }, []);

  return (

    <section id="projects" className="container py-5">

      <h2>Projects</h2>

      {projects.map((project, index) => (

        <div className="card p-3 mb-3" key={index}>

          <h3>{project.title}</h3>

          <p>{project.tech}</p>

        </div>

      ))}

    </section>

  );

}

export default Projects;