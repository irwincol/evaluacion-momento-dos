import { NavLink } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <section>
          <h3>URBAN THREADS</h3>
          <p>
            Redefiniendo el estilo urbano con disenos minimalistas y calidad
            premium.
          </p>
        </section>

        <section>
          <h4>ENLACES</h4>
          <NavLink to="/">Inicio</NavLink>
          <NavLink to="/productos">Productos</NavLink>
          <NavLink to="/contacto">Contacto</NavLink>
        </section>

        <section>
          <h4>AYUDA</h4>
          <a href="/">Guia de tallas</a>
          <a href="/">Envios</a>
          <a href="/">Devoluciones</a>
          <a href="/">FAQ</a>
        </section>

        <section>
          <h4>SIGUENOS</h4>
          <p>Instagram</p>
          <p>Facebook</p>
          <p>TikTok</p>
        </section>
      </div>

      <div className="footer__bottom">
        <p>© 2024 Urban Threads. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}

export default Footer;
