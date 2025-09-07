import React, { useState, useEffect } from 'react';

function Projects({projectsRef}) {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://api.github.com/users/chicoz0/repos')
      .then(response => response.json())
      .then(data => {
        setRepos(data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Erro ao buscar os repositórios:", error);
        setLoading(false);
      });
  }, []);

  return (
    <section ref={projectsRef} className="projects-section">
      <h2>Projetos</h2>
      {loading ? (
        <p>Carregando projetos...</p>
      ) : (
        <ul className="projects-list">
          {repos.map(repo => (
            <li key={repo.id} className="project-item">
              <h3>{repo.name}</h3>
              <p>{repo.description || "Sem descrição disponível."}</p>
              <a href={repo.html_url} target="_blank" rel="noopener noreferrer">Ver no GitHub</a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default Projects;