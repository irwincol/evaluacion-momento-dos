import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">
      <div className="container hero__content">
        <p className="eyebrow">ESTILO URBANO REDEFINIDO</p>
        <h1>Descubre nuestra coleccion exclusiva de ropa urbana minimalista</h1>
        <p className="hero__text">
          Siluetas limpias, materiales premium y una identidad visual sobria para
          quienes viven la ciudad con personalidad.
        </p>
        <Link className="button-primary" to="/productos">
          EXPLORAR COLECCION
        </Link>
      </div>
    </section>
  );
}

export default Hero;
