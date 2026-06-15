import { useEffect, useState } from "react";
import API from "../api/api";

function Stats() {

  const [stats, setStats] = useState({
    experience: "",
    projects: "",
    aws_services: "",
    cost_optimization: ""
  });

  useEffect(() => {

    API.get("/stats")
      .then((response) => {
        setStats(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

  }, []);

  return (

    <section className="container py-5">

      <div className="row g-4 text-center">

        <div className="col-lg-3 col-md-6">
          <button className="btn btn-dark w-100 py-4 rounded-4 shadow">
            <h2 className="text-info mb-1">{stats.experience}</h2>
            <span>Years Experience</span>
          </button>
        </div>

        <div className="col-lg-3 col-md-6">
          <button className="btn btn-dark w-100 py-4 rounded-4 shadow">
            <h2 className="text-success mb-1">{stats.projects}</h2>
            <span>Projects</span>
          </button>
        </div>

        <div className="col-lg-3 col-md-6">
          <button className="btn btn-dark w-100 py-4 rounded-4 shadow">
            <h2 className="text-warning mb-1">{stats.aws_services}+</h2>
            <span>AWS Services</span>
          </button>
        </div>

        <div className="col-lg-3 col-md-6">
          <button className="btn btn-dark w-100 py-4 rounded-4 shadow">
            <h2 className="text-primary mb-1">{stats.cost_optimization}</h2>
            <span>Cost Optimization</span>
          </button>
        </div>

      </div>

    </section>

  );
}

export default Stats;