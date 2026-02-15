import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { dispatch } = useContext(CartContext);

  return (
    <div className="border p-4 rounded-lg shadow-md">
      <img src={product.image} alt={product.name} className="w-full mb-2" />
      <h2 className="text-lg font-semibold">{product.name}</h2>
      <p className="text-gray-600 mb-2">₹ {product.price}</p>

      <button
        onClick={() =>
          dispatch({ type: "ADD_TO_CART", payload: product })  // dispatch send this msg to reducer
        }
        // That action goes to reducer → reducer updates state → all components 
        // using cart re-render automatically.
        className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;