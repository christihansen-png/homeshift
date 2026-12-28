function Footer() {
  return (
    <footer className="footer">
      <p>
        Made with <span className="heart">♥</span> by Christi Moore
      </p>
      <p className="footer-links">
        <a
          href="https://github.com/christihansen-png/homeshift"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
        {" • "}
        <a
          href="https://www.linkedin.com/in/christina-hansen-moore-bba62b43a/"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
      </p>
      <p className="copyright">
        <a href="HTTPS://Beautifulyouwebstudio.com">
          © Beautifulyouwebstudio.com {new Date().getFullYear()}
        </a>
      </p>
    </footer>
  );
}

export default Footer;
