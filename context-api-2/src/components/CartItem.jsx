import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const CartItem = ({ item }) => {
  const { dispatch } = useContext(CartContext);

  return (
    <div className="flex justify-between items-center border p-4 rounded-lg mb-4">
      <div>
        <h2 className="font-semibold">{item.name}</h2>
        <p>₹ {item.price}</p>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() =>
            dispatch({ type: "DECREASE_QUANTITY", payload: item.id })
          }
          className="bg-gray-300 px-2 rounded"
        >
          -
        </button>

        <span>{item.quantity}</span>

        <button
          onClick={() =>
            dispatch({ type: "INCREASE_QUANTITY", payload: item.id })
          }
          className="bg-gray-300 px-2 rounded"
        >
          +
        </button>

        <button
          onClick={() =>
            dispatch({ type: "REMOVE_FROM_CART", payload: item.id })
          }
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;