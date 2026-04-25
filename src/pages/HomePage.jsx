import FeatureCard from "../components/FeatureCard";
import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";
import SectionTitle from "../components/SectionTitle";
import { products } from "../data/products";

const features = [
  {
    title: "DISENO UNICO",
    description: "Piezas exclusivas con estetica urbana y minimalista",
  },
  {
    title: "CALIDAD PREMIUM",
    description: "Materiales de alta calidad para maxima durabilidad",
  },
  {
    title: "ENVIO RAPIDO",
    description: "Entrega express en 24-48 horas",
  },
];

function HomePage() {
  return (
    <>
      <Hero />

      <section className="section">
        <div className="container feature-grid">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </section>

      <section className="section section--products-preview">
        <div className="container">
          <SectionTitle
            title="NUESTRA COLECCION"
            description="Estilo urbano para cada ocasion"
          />

          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default HomePage;
