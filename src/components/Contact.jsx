import React, { useState } from 'react';

function Contact({contactRef}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Obrigado, ${name}! Sua mensagem foi enviada.`);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section ref={contactRef} className="contact-section">
      <h2>Contato</h2>
      <div className="social-links">
        <a href="https://www.linkedin.com/in/chicos0" target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a href="https://github.com/chicoz0" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href="http://lattes.cnpq.br/9487566527044104" target="_blank" rel="noopener noreferrer">
          Lattes
        </a>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Seu Nome</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Seu Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="message">Sua Mensagem</label>
          <textarea
            id="message"
            rows="5"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          ></textarea>
        </div>
        <button type="submit">Enviar Mensagem</button>
      </form>
    </section>
  );
}

export default Contact;