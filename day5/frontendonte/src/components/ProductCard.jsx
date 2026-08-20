const ProductCard = ({ product }) => {
  return (
    <div>
      <img src={product.thumbnail} alt={product.title} />

      <h2>{product.title}</h2>

      <p>{product.description}</p>

      <p>${product.price}</p>

      <p>⭐ {product.rating}</p>
    </div>
  );
};

export default ProductCard;