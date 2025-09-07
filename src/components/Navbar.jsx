function Navbar({ onScrollTo, aboutRef, projectsRef, skillsRef, experienceRef, contactRef }) {
  return (
    <nav className="navbar">
      <a href="/">chicos0's Inn</a>
      <ul>
        <li><a href="#sobre" onClick={() => onScrollTo(aboutRef)}>Sobre Mim</a></li>
        <li><a href="#projetos" onClick={() => onScrollTo(projectsRef)}>Projetos</a></li>
        <li><a href="#habilidades" onClick={() => onScrollTo(skillsRef)}>Habilidades</a></li>
        <li><a href="#experiencia" onClick={() => onScrollTo(experienceRef)}>Experiência</a></li>
        <li><a href="#contato" onClick={() => onScrollTo(contactRef)}>Contato</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;