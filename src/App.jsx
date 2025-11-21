
import { useEffect, useState } from 'react';
import './App.css'
import Addproducts from './components/Addproducts'
import Allproducts from './components/Allproducts';
import { getProducts } from "./services/api";

function App() {
const [products, setProducts] = useState([]);

  const loadProducts = async () => {
    const res = await getProducts();
    setProducts(res.data);
  };

  useEffect(() => {
    loadProducts();
  }, []);
  return (
    <>

    <h1 className='text-center text-2xl text-blue-600'>PRODUCT  MANAGEMENT</h1>
      <Addproducts/>
      <Allproducts products={products}/>
    </>
  )
}

export default App
