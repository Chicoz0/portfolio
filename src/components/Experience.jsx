import React from 'react';

function Experience({ experienceRef, experience }) {
  return (
    <section ref={experienceRef} className="experience-section">
      <h2>Experiência Profissional</h2>
      <ul className="experience-list">
        {experience.map((job, index) => (
          <li key={index} className="experience-item">
            <div className="job-header">
              <h3>{job.title}</h3>
              <p>{job.dates}</p>
            </div>
            <h4>{job.company}</h4>
            <p>{job.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Experience;