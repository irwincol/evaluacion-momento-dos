import ProductCard from "../components/ProductCard";
import SectionTitle from "../components/SectionTitle";
import { products } from "../data/products";

function ProductsPage() {
  return (
    <section className="section section--inner-page">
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
  );
}

export default ProductsPage;
