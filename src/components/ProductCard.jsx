function ProductCard({ product }) {
  return (
    <article className="product-card">
      <div className="product-card__image" aria-hidden="true">
        {product.name.slice(0, 2).toUpperCase()}
      </div>
      <div className="product-card__body">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-card__footer">
          <strong>{product.price}</strong>
          <button type="button">ANADIR</button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
