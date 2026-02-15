import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import CartItem from "./CartItem";

const CartPage = () => {
  const { cart } = useContext(CartContext);

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Your Cart</h2>

      {cart.length === 0 && (
        <p className="text-gray-500">Cart is empty</p>
      )}

      {cart.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}

      {cart.length > 0 && (
        <div className="mt-6 text-xl font-semibold">
          Total: ₹ {totalPrice}
        </div>
      )}
    </div>
  );
};

export default CartPage;