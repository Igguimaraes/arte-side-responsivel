import "./contact.css";
const Contact = () => {
  return (
    <section className="contact">
      <div className="container">
        <header className="contact__header">
          <h1>Contato</h1>
          <p>
            Sinta-se a vontade para explorar meu perfil e trabalhos como este
            nas plataormas abaixo.
          </p>
        </header>

        <div className="contact__links">
          <a
            href="https://www.linkedin.com/in/igor-guimaraes-543927391"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
          >
            <span className="contact-card__label"> Linkedin</span>
            <span className="contact-card__value">
              Perfil profissional e experiências
            </span>
          </a>
          <a
            href="https://github.com/Igguimaraes"
            target="_blank"
            rel="nooper noreferrer"
            className="contact-card"
          >
            <span className="contact-card__label"> GitHub</span>
            <span className="contact-card__value">
              Projetos, experimentos e código fonte.
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
