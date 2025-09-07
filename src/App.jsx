import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';
import React, { useRef } from 'react';
import './App.css';

function App() {
  
  const aboutRef = useRef(null);
  const projectsRef = useRef(null);
  const skillsRef = useRef(null);
  const contactRef = useRef(null);
  const experienceRef = useRef(null);

  const handleScroll = (ref) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  const minhasHabilidades = ['HTML', 'CSS', 'JavaScript', 'React', 'Python', 'Django',
     'Ruby', 'Node.js', 'PostgreSQL', 'SQL', 'NoSQL', 'R', 'Git', 'Docker', 'Linux',
      'GSheets', 'Scrum', 'Kanban', 'Agile', 'KPIs', 'OKRs', 'PDCA'];


  const minhaExperiencia = [
    {
      title: 'Desenvolvedor Front-end',
      company: 'Pixel - Soluções Digitais',
      dates: 'maio 2025 - Atualmente',
      description: 'Desenvolvimento e manutenção de aplicações web utilizando HTML, CSS, Java SCript e React.'
    },
    {
      title: 'Gestor de Fisioterapia Hospitalar no Hospital Baía Sul',
      company: 'AGE Fisioterapia',
      dates: 'agosto 2023 - setembro 2025',
      description: 'Responsável pela gestão de uma equipe de fisioterapeutas, garantindo a excelência do serviço na UTI e Unidades de Internação. Trabalho com OKRs, KPIs e metodologia ágil.'
    },
    {
      title: 'Membro do time de Produto, UX/UI e Estratégia',
      company: 'ColabS - UFSC',
      dates: 'abril 2025 - agosto 2025',
      description: 'Atuei na estruturação organizacional, no design do produto e na definição da estratégia tecnológica do app de controle financeiro para estudantes. Modelei o MVP com base na metodologia MoSCoW, defini o modelo de organização em squads e conduzi pesquisas de stacks tecnológicas com análise de trade-offs.'
    },
    {
      title: 'Desenvolvedor Full-stack Ruby on Rails',
      company: 'Autônomo',
      dates: 'setembro 2024 - Atualmente',
      description: 'Desenvolvimento e manutenção de aplicações web em Ruby on Rails com HTML5, CSS3 e JavaScript, integrando bancos de dados SQLite3 e PostgreSQL. Habilidades em Docker, Git/GitHub e metodologias ágeis.'
    }
  ];

  return (
    <div className="app-container">
      <Navbar
      onScrollTo={handleScroll}
      aboutRef={aboutRef}
      projectsRef={projectsRef}
      skillsRef={skillsRef}
      experienceRef={experienceRef}
      contactRef={contactRef} />
      <Hero />
      <About aboutRef={aboutRef} />
      <Projects projectsRef={projectsRef} />
      <Skills skills={minhasHabilidades} skillsRef={skillsRef} />
      <Experience experience={minhaExperiencia} experienceRef={experienceRef} />
      <Contact contactRef={contactRef} />
    </div>
  );
}

export default App;