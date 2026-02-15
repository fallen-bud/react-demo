import {useReducer,useEffect} from 'react';
import { CartContext } from './CartContext';
import { cartReducer } from './cartReducer';


const getInitialCart = () => {
  const savedCart = localStorage.getItem("cart");
  return savedCart ? JSON.parse(savedCart) : [];
};


const initialState = {
    cart : getInitialCart(),
};

export const CartProvider = ({children}) => {
    const [state, dispatch] = useReducer(cartReducer, initialState);

     // Save to localStorage whenever cart changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(state.cart));
  },[state.cart]);

    return (
        <CartContext.Provider value = {{cart : state.cart,dispatch}}>
            {children}
        </CartContext.Provider>
    );
};