import { useEffect, useState } from "react";
import API from "../api/api";

function About() {

  const [profile, setProfile] = useState({});

  useEffect(() => {
    API.get("/profile")
      .then((response) => {
        setProfile(response.data);
      })
      .catch((error) => console.error(error));
  }, []);

  return (
    <section id="about" className="container py-5">

      <h2 className="mb-4">About Me</h2>

      <div className="card p-4">

        <h3>{profile.name}</h3>

        <h5 className="text-info">{profile.role}</h5>

        <p>{profile.summary}</p>

        <hr />

        <p><strong>Experience:</strong> {profile.experience}</p>

        <p><strong>Email:</strong> {profile.email}</p>

        <p><strong>Phone:</strong> {profile.phone}</p>

        <p><strong>Location:</strong> {profile.location}</p>

      </div>

    </section>
  );
}

export default About;