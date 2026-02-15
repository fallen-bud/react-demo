import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const { cart } = useContext(CartContext);  // Now this component directly reads global cart.
                                             // No props 
                                            // No drilling
                                            // Direct access

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    // reduce use to calculate total quantity
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">My Store</h1>
      <div className="text-lg">
        Cart 🛒 ({totalItems})
      </div>
    </nav>
  );
};

export default Navbar;