import { useEffect, useState } from "react";
import API from "../api/api";

function Skills() {

  const [skills, setSkills] = useState([]);

  useEffect(() => {

    API.get("/skills")
      .then((response) => {
        setSkills(response.data);
      });

  }, []);

  return (

    <section id="skills" className="container py-5">

      <h2>Skills</h2>

      <div className="row">

        {skills.map((skill, index) => (

          <div className="col-md-3 mb-3" key={index}>

            <div className="card p-3 text-center">

              {skill}

            </div>

          </div>

        ))}

      </div>

    </section>

  );

}

export default Skills;