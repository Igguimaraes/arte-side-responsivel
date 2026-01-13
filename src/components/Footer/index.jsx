import "./footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container">
        <p className="footer__brand">
          © {new Date().getFullYear()} Igor Guimarães Dev.
        </p>

        <nav className="footer__links">
          <a
            href="https://www.linkedin.com/in/igor-guimaraes-543927391"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/Igguimaraes"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
