import React from 'react'
import ProductList from './components/ProductList'
import Navbar from './components/Navbar';
import CartPage from './components/CartPage';

function App() {
  return (
    <div>
      <Navbar />
      <ProductList />
      <CartPage />
    </div>
  );
}

export default App;