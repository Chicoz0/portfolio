import React from 'react';

function Skills({ skillsRef, skills }) {
  return (
    <section ref={skillsRef} className="skills-section">
      <h2>Habilidades</h2>
      <ul className="skills-list">
        {skills.map((skill, index) => (
          <li key={index} className="skill-item">
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Skills;