import { useEffect, useState } from "react";
import API from "../api/api";

function Experience() {

  const [exp, setExp] = useState({});

  useEffect(() => {

    API.get("/experience")
      .then((response) => {
        setExp(response.data);
      });

  }, []);

  return (

    <section id="experience" className="container py-5">

      <h2>{exp.company}</h2>

      <h4>{exp.designation}</h4>

      <p>{exp.duration}</p>

    </section>

  );

}

export default Experience;