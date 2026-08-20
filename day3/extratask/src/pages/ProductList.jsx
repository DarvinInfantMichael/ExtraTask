import { useCart } from "./context/CartContext";

const products = [
  {
    id: 1,
    name: "Laptop",
    price: 50000,
  },
  {
    id: 2,
    name: "Headphones",
    price: 2000,
  },
  {
    id: 3,
    name: "Keyboard",
    price: 3000,
  },
];

const ProductList = () => {
  const { cart, dispatch } = useCart();

  const addToCart = (product) => {
    dispatch({
      type: "ADD_TO_CART",
      payload: product,
    });
  };

  return (
    <div>
      <h1>Products</h1>

      {products.map((product) => (
        <div key={product.id}>
          <h3>{product.name}</h3>

          <p>₹{product.price}</p>

          <button
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      ))}

      <hr />

      <h2>Cart</h2>

      {cart.map((item) => (
        <div key={item.id}>
          <h3>{item.name}</h3>

          <p>Price: ₹{item.price}</p>

          <p>
            Quantity: {item.quantity}
          </p>
        </div>
      ))}
    </div>
  );
};

export default ProductList;